'use client';
import Image from 'next/image';
import { ShieldCheck, FileBadge } from 'lucide-react';

export default function CheckoutInfoSection() {
    return (
        <>
            <div className="mt-16 max-w-2xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <FileBadge className="w-10 h-10 text-gray-700 shrink-0"/>
                    <div>
                        <h3 className="font-semibold">Notas Fiscais</h3>
                        <p className="text-sm text-gray-600">Compra protegida: nota fiscal eletrônica inclusa.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-16 flex justify-center items-center shrink-0">
                        <Image src="https://logodownload.org/wp-content/uploads/2014/05/correios-logo-0.png" alt="Correios" width={80} height={60} className="object-contain" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Envio Nacional</h3>
                        <p className="text-sm text-gray-600">Experiência Eletro Prime garantida. Envio seguro para todo o Brasil.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <ShieldCheck className="w-10 h-10 text-gray-700 shrink-0"/>
                    <div>
                        <h3 className="font-semibold">Privacidade</h3>
                        <p className="text-sm text-gray-600">Checkout confidencial, seus dados protegidos.</p>
                    </div>
                </div>
            </div>

            <div className="mt-16 text-center">
                <h3 className="text-gray-600 mb-4">Formas de pagamento</h3>
                <div className="flex justify-center">
                    <Image src="https://marketplace.canva.com/d8Tqs/MAG-cFd8Tqs/1/tl/canva-logo-do-pix-m%C3%A9todo-de-pagamento-MAG-cFd8Tqs.png" alt="Formas de Pagamento" width={40} height={40} className="object-contain" />
                </div>
            </div>
        </>
    );
}
