'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Product } from '@/lib/types';

const PurchaseModal = ({ isOpen, onClose, product }: { isOpen: boolean, onClose: () => void, product: Product | null }) => {
    const router = useRouter();

    if (!product) return null;

    const handlePurchase = () => {
        router.push('/checkout');
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-sm mx-auto p-0 bg-white rounded-3xl">
                <DialogHeader className="p-6 pb-4">
                    <DialogTitle className="text-xl font-bold text-gray-900">Comprar Produto</DialogTitle>
                </DialogHeader>
                <div className="px-6 pb-6">
                    <div className="flex gap-4 mb-6">
                        <Image src={product.imageUrl} alt={product.name} width={80} height={80} className="w-20 h-20 object-cover rounded-lg" />
                        <div className="flex-1">
                            <h3 className="font-medium text-gray-900 mb-1 leading-tight">{product.name}</h3>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl font-bold text-orange-600">R$ {product.price.toFixed(2).replace('.', ',')}</span>
                                {product.originalPrice && (
                                    <span className="text-sm text-gray-500 line-through">R$ {product.originalPrice.toFixed(2).replace('.', ',')}</span>
                                )}
                                {product.originalPrice &&
                                <span className="text-sm bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-medium">
                                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                </span>
                                }
                            </div>
                            <div className="text-sm text-teal-600 bg-teal-100 px-3 py-1 rounded-full inline-block mt-2">
                                Frete grátis
                            </div>
                        </div>
                    </div>
                    <div className="mb-6">
                        <h4 className="font-medium text-gray-900 mb-3">Voltagem:</h4>
                        <div className="flex">
                            <span className="p-3 rounded-lg border text-sm font-medium bg-orange-50 border-orange-500 text-orange-700">
                                Bivolt
                            </span>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 h-auto text-base" onClick={handlePurchase}>Confirmar compra</Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PurchaseModal;