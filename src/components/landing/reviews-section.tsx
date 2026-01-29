
'use client';
import React from 'react';
import Image from 'next/image';
import StarRating from './star-rating';
import type { Review, RatingSummary } from './types';

interface ReviewsSectionProps {
    reviews: Review[];
    ratingsSummary: RatingSummary[];
    totalReviews: number;
    onImageClick: (src: string) => void;
}

const ReviewsSection = ({ reviews, ratingsSummary, totalReviews, onImageClick }: ReviewsSectionProps) => {
    return (
        <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Avaliações ({totalReviews})</h3>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <div className="flex items-center justify-between mb-3">
                   <div className="flex items-center gap-2">
                     <span className="text-2xl font-bold">4.9</span>
                     <div>
                       <StarRating rating={4.9} size="sm" />
                       <p className="text-xs text-gray-600">{totalReviews} avaliações</p>
                     </div>
                   </div>
                </div>
                <div className="space-y-1">
                    {ratingsSummary.map(rating => (
                        <div key={rating.stars} className="flex items-center gap-2">
                            <span className="text-xs w-6">{rating.stars}★</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                                <div className="bg-yellow-400 h-1.5 rounded-full" style={{ width: `${(rating.count / totalReviews) * 100}%` }}></div>
                            </div>
                            <span className="text-xs text-gray-600 w-8 text-right">{rating.count}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="space-y-3">
                {reviews.map((review, index) => (
                    <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                        <div className="flex items-center gap-2 mb-2">
                            <Image src={review.image} alt={`Foto de ${review.name}`} width={32} height={32} className="w-8 h-8 rounded-full object-cover" />
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                   <span className="text-sm font-medium">{review.name}</span>
                                   <span className="text-xs text-gray-500">{review.location}</span>
                                </div>
                                <StarRating rating={review.rating} size="sm" />
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{review.comment}</p>
                        {review.productImage && (
                            <Image 
                                src={review.productImage} 
                                alt="Foto do produto em uso - toque para ampliar"
                                width={192}
                                height={128} 
                                className="w-full max-w-48 h-32 object-cover rounded-lg cursor-zoom-in"
                                onClick={() => onImageClick(review.productImage)}
                                loading="lazy"
                            />
                        )}
                    </div>
                ))}
                <button className="text-sm text-orange-600 font-medium">Ver todas as avaliações</button>
            </div>
        </div>
    );
};

export default ReviewsSection;
