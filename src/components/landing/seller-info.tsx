
'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CircleCheckBig } from 'lucide-react';

const SellerInfo = ({ onSellerInfoOpen }: { onSellerInfoOpen: () => void }) => {
    const [isFollowing, setIsFollowing] = useState(false);

    return (
        <div className="mb-6 bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
                <Image src="https://eletroprime.store/assets/logolaranjaeletroprime.png" alt="EletroPrime Store" width={48} height={48} className="w-12 h-12 rounded-lg" />
                <div className="flex-1">
                   <div className="flex items-center gap-2 mb-1">
                     <span className="font-semibold text-gray-900">EletroPrime Store</span>
                     <div className="flex items-center gap-1 bg-green-100 px-2 py-0.5 rounded">
                         <CircleCheckBig className="w-3 h-3 text-green-600" />
                         <span className="text-xs text-green-700 font-medium">Loja Verificada</span>
                     </div>
                   </div>
                    <p className="text-sm text-gray-600">2.135 produtos</p>
                    <p className="text-xs text-gray-500">Vendedor desde julho de 2021</p>
                </div>
                <Button variant="outline" size="sm" className={`${isFollowing ? 'bg-green-50 text-green-700 border-green-200' : 'text-yellow-600 border-yellow-200 hover:bg-yellow-50'}`} onClick={() => setIsFollowing(!isFollowing)}>
                    {isFollowing ? 'Seguindo' : 'Seguir'}
                </Button>
            </div>
            <Button variant="ghost" className="text-sm text-blue-600 hover:text-blue-700 p-0 h-auto font-normal" onClick={onSellerInfoOpen}>
                Ver informações da loja
            </Button>
        </div>
    );
};

export default SellerInfo;
