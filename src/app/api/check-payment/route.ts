import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const transactionId = searchParams.get('saleId');

  if (!transactionId) {
    return NextResponse.json({ message: 'ID da transação não fornecido.' }, { status: 400 });
  }

  const publicKey = process.env.INPAGAMENTOS_PUBLIC_KEY;
  const secretKey = process.env.INPAGAMENTOS_SECRET_KEY;

  if (!publicKey || !secretKey) {
    return NextResponse.json({ message: 'Chave pública ou secreta não configurada.' }, { status: 500 });
  }

  const auth = 'Basic ' + Buffer.from(publicKey + ':' + secretKey).toString('base64');

  try {
    const response = await fetch(`https://api.inpagamentos.com/v1/transactions/${transactionId}`, {
      method: 'GET',
      headers: {
        'Authorization': auth,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ message: data.message || 'Erro ao buscar status do pagamento.' }, { status: response.status });
    }

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('Error checking payment status:', error);
    return NextResponse.json({ message: 'Erro interno do servidor.' }, { status: 500 });
  }
}
