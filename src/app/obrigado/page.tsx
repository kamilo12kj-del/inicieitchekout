'use client';
import { CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function ObrigadoPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Pagamento Aprovado!</h1>
            <p className="text-gray-600 mb-6">Obrigado pela sua compra. Seu pedido foi confirmado e já estamos preparando tudo para o envio.</p>
            
            <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6 text-left">
                <p className="text-sm text-green-800">
                    Você receberá o seu <strong>código de rastreio</strong> por e-mail e WhatsApp em breve.
                </p>
            </div>

            <Button onClick={() => router.push('/')} className="w-full bg-orange-500 hover:bg-orange-600">
                Voltar para a Loja
            </Button>
        </div>
    </div>
  );
}
