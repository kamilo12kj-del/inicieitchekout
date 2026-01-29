
'use client';
import React, { useState } from 'react';
import type { Product } from '@/lib/types';

const ProductDescription = ({ product }: { product: Product }) => {
    const [isDescriptionExpanded, setDescriptionExpanded] = useState(false);

    return (
        <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Sobre o produto</h3>
            <div className="space-y-4">
                <div>
                    <h4 className="font-medium text-sm mb-2 text-gray-900">Descrição do Produto</h4>
                    <div className="space-y-4 text-sm text-gray-700">
                        <p className="leading-relaxed">{product.description}</p>
                        {isDescriptionExpanded && (
                            <div className="space-y-4">
                                <div>
                                    <h5 className="font-medium mb-2">Itens Inclusos</h5>
                                    <ul className="list-disc pl-5 space-y-1">
                                        {product.details?.map((item, index) => <li key={index}>{item}</li>)}
                                    </ul>
                                </div>
                            </div>
                        )}
                        <button onClick={() => setDescriptionExpanded(!isDescriptionExpanded)} className="text-sm text-orange-600 font-medium mt-3 hover:text-orange-700">
                            {isDescriptionExpanded ? 'Ver menos' : 'Ver mais'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDescription;
