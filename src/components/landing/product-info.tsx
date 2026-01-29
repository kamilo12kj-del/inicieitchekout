
'use client';
import React from 'react';
import StarRating from './star-rating';
import type { Product } from '@/lib/types';

const ProductInfo = ({ product }: { product: Product }) => {
    return (
        <>
            <div className="bg-gradient-to-r from-pink-100 to-pink-50 border border-pink-200 rounded-lg px-3 py-2 mb-3">
                <p className="text-sm font-medium text-pink-700 text-center">Desconto exclusivo na primeira Compra</p>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
                <StarRating rating={product.rating} size="sm" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-sm text-gray-500">({product.reviews} avaliações)</span>
                <span className="text-sm text-gray-500">• {Math.floor(product.reviews * 2.37)} vendidos</span>
            </div>
        </>
    );
};

export default ProductInfo;
