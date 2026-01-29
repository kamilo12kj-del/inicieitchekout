import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("====== WEBHOOK RECEIVED ======", JSON.stringify(body, null, 2));

    // Flexible payload handling for Inpagamentos
    const sale = body.data || body;
    const eventType = body.event;

    // Check for a 'paid' status, accommodating different structures
    if (eventType === 'sale.paid' || sale.status === 'paid') {
      const saleId = sale.id;
      if (!saleId) {
        console.error("Webhook received a 'paid' event but no sale ID was found.");
        return NextResponse.json({ received: true, message: "Sale ID missing." });
      }
      
      const productValue = sale.value ? sale.value / 100 : sale.amount / 100;
      if (!productValue) {
        console.error(`Webhook for sale ${saleId} is missing the transaction value.`);
         return NextResponse.json({ received: true, message: "Transaction value missing." });
      }


      console.log(`Sale ${saleId} has been paid. Triggering TikTok Purchase event(s).`);

      const pixelIdsStr = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_IDS || '';
      const accessTokensStr = process.env.TIKTOK_ACCESS_TOKENS || '';
      const pixelIds = pixelIdsStr.split(',').map(id => id.trim()).filter(Boolean);
      const accessTokens = accessTokensStr.split(',').map(token => token.trim()).filter(Boolean);

      if (pixelIds.length === 0 || accessTokens.length === 0) {
        console.log("TikTok credentials not configured. Skipping server event.");
        return NextResponse.json({ received: true, message: "TikTok credentials not set." });
      }
      if (pixelIds.length !== accessTokens.length) {
        console.error("TikTok credential mismatch: The number of pixel IDs does not match the number of access tokens.");
         return NextResponse.json({ received: true, message: "TikTok credential mismatch." });
      }

      // Prepare user data for TikTok with SHA256 hashing for privacy
      const userEmail = sale.customer?.email;
      const userPhone = sale.customer?.phone;
      const userAgent = req.headers.get('user-agent') || '';
      const clientIp = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '0.0.0.0';
      const contentId = sale.items && sale.items.length > 0 ? sale.items[0].id : 'unknown';

      const userData = {
        ...(userEmail && { email: crypto.createHash('sha256').update(userEmail.toLowerCase()).digest('hex') }),
        ...(userPhone && { phone_number: crypto.createHash('sha256').update(String(userPhone).replace(/\D/g, '')).digest('hex') }),
      };

      const eventPromises = pixelIds.map(async (pixelId, index) => {
        const accessToken = accessTokens[index];
        // Using the official payload structure for the TikTok Events API (v1.3)
        const tiktokPayload = {
            "pixel_code": pixelId,
            "data": [{
                "event": "Purchase",
                "event_time": Math.floor(Date.now() / 1000),
                "event_id": `${saleId}_${Date.now()}_${index}`, // Unique event ID per pixel
                "user": {
                  ...userData,
                  client_ip_address: clientIp,
                  client_user_agent: userAgent,
                },
                "properties": {
                  "contents": [
                    {
                      "content_id": contentId,
                      "quantity": 1,
                      "price": productValue,
                    },
                  ],
                  "value": productValue,
                  "currency": "BRL",
                },
            }]
        };

        try {
          // Using the correct endpoint for server-side pixel events
          const tiktokResponse = await fetch('https://business-api.tiktok.com/open_api/v1.3/pixel/track/', {
            method: 'POST',
            headers: { 'Access-Token': accessToken, 'Content-Type': 'application/json' },
            body: JSON.stringify(tiktokPayload),
          });
          const tiktokResponseData = await tiktokResponse.json();
          if (!tiktokResponse.ok || tiktokResponseData.code !== 0) {
              console.error(`TikTok response error for pixel ${pixelId}:`, JSON.stringify(tiktokResponseData, null, 2));
              console.error('Payload sent:', JSON.stringify(tiktokPayload, null, 2));
          } else {
              console.log(`TikTok 'Purchase' event sent successfully for pixel ${pixelId}.`);
          }
        } catch(e) { console.error(`Error sending event to TikTok pixel ${pixelId}:`, e); }
      });
      await Promise.all(eventPromises);
    } else {
      console.log("Webhook received, but status was not 'paid'. No action taken.", `Status: ${sale.status || 'N/A'}, Event: ${eventType || 'N/A'}`);
    }
    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ message: 'Error processing webhook' }, { status: 500 });
  }
}
