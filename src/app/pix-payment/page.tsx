'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// This page is deprecated and no longer in use.
// The main checkout page now handles the PIX display.
export default function DeprecatedPixPaymentPage() {
    const router = useRouter();
    useEffect(() => {
        router.replace('/');
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-orange-500" />
                <p className="mt-4 text-gray-600">Redirecionando...</p>
            </div>
        </div>
    );
}
