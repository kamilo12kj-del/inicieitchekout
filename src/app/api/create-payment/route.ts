import { NextResponse } from 'next/server';
import { products } from '@/lib/products';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name, email, cpf, amount, productId,
      street, number, complement, cep, neighborhood, city, state, noEmail
    } = body;

    const product = products.find(p => p.id === productId);

    if (!product) {
      return NextResponse.json({ error: 'Produto não encontrado.' }, { status: 404 });
    }

    if (!name || (!email && !noEmail) || !cpf || !amount || !street || !number || !cep || !neighborhood || !city || !state) {
        return NextResponse.json({ error: 'Todos os campos de dados e endereço são obrigatórios.' }, { status: 400 });
    }

    const publicKey = process.env.INPAGAMENTOS_PUBLIC_KEY;
    const secretKey = process.env.INPAGAMENTOS_SECRET_KEY;

    if (!publicKey || !secretKey) {
      return NextResponse.json({ error: 'Chave pública ou secreta não configurada no servidor.' }, { status: 500 });
    }

    const auth = 'Basic ' + Buffer.from(publicKey + ':' + secretKey).toString('base64');
    const amountInCents = Math.round(amount * 100);
    const sanitizedCpf = String(cpf).replace(/\D/g, '');
    const sanitizedCep = String(cep).replace(/\D/g, '');

    const payload = {
      amount: amountInCents,
      paymentMethod: 'pix',
      currency: "BRL",
      customer: {
        name,
        email: noEmail ? undefined : email,
        document: {
          type: "cpf",
          number: sanitizedCpf,
        },
        address: {
            street,
            number,
            complement,
            zip_code: sanitizedCep,
            neighborhood,
            city,
            state,
            country: "BR"
        }
      },
      items: [
        {
          title: `Leilão de Estoque - Cód. ${productId}`,
          unitPrice: Math.round(amount * 100),
          quantity: 1,
          tangible: true,
        }
      ]
    };

    const response = await fetch('https://api.inpagamentos.com/v1/transactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': auth,
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const rawText = await response.text();
    const contentType = response.headers.get("content-type");

    if (contentType && contentType.indexOf("application/json") !== -1) {
        const data = JSON.parse(rawText);
        if (!response.ok) {
          return NextResponse.json({ error: (data as any).message || 'Erro da API de Pagamentos.', raw: JSON.stringify(data, null, 2) }, { status: response.status });
        }

        const transactionId = data.id;
        const pixCopyPaste = data.pix?.qrcode;

        if (!transactionId || !pixCopyPaste) {
            return NextResponse.json({ error: 'Resposta da API de pagamentos incompleta. Faltam dados do PIX.', raw: rawText }, { status: 500 });
        }

        const pixQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(pixCopyPaste)}`;

        return NextResponse.json({
            id: transactionId,
            pix_qr_code: pixQrCodeUrl,
            pix_copy_paste: pixCopyPaste,
        }, { status: 200 });

    } else {
        const errorDetails = `Content-Type: ${contentType}\n\n${rawText}`;
        return NextResponse.json({
            error: 'Inpagamentos retornou uma resposta inválida (não-JSON). Verifique a configuração das chaves de API no painel.',
            raw: errorDetails
        }, { status: response.status || 500 });
    }

  } catch (err: any) {
    console.error("FETCH FAILED:", err);
    return NextResponse.json({
      error: "Falha na comunicação com o servidor de pagamentos.",
      details: err.message,
    }, { status: 500 });
  }
}
