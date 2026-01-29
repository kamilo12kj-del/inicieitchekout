'use client';
import Image from 'next/image';
import { reviews } from '@/components/landing/review-data';
import StarRating from '@/components/landing/star-rating';

export default function CheckoutReviewsSection() {
    return (
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-6">O que nossos clientes dizem</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {reviews.slice(0, 3).map((review, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
                        <Image src={review.image} alt={`Foto de ${review.name}`} width={64} height={64} className="w-16 h-16 rounded-full object-cover mx-auto mb-4" />
                        <h3 className="font-semibold">{review.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">{review.location}</p>
                        <StarRating rating={review.rating} size="sm" />
                        <p className="text-sm text-gray-700 mt-3">"{review.comment}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
