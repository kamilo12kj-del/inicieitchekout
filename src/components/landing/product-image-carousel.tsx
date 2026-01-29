
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { CarouselApi } from "@/components/ui/carousel"

type ProductImage = {
    imageUrl: string;
    alt: string;
}

const ProductImageCarousel = ({ className, images }: { className?: string, images: ProductImage[] | undefined }) => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (api) {
            api.on("select", () => {
                setCurrent(api.selectedScrollSnap());
            });
        }
    }, [api]);

    const handleThumbClick = (index: number) => {
        if(api) {
            api.scrollTo(index);
        }
    }

    if(!images || images.length === 0) return null;

    return (
        <div className={`relative ${className}`}>
             <Carousel className="w-full" setApi={setApi} opts={{loop: true}}>
                <CarouselContent>
                    {images.map((image, index) => (
                        <CarouselItem key={index}>
                            <div>
                                <Image
                                    src={image.imageUrl}
                                    alt={image.alt || `Product image ${index + 1}`}
                                    width={600}
                                    height={600}
                                    className="w-full h-80 object-contain bg-white"
                                    loading={index === 0 ? "eager" : "lazy"}
                                    priority={index === 0}
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 bg-white/80 hover:bg-white/90 border-0 shadow-lg" />
                <CarouselNext className="right-2 bg-white/80 hover:bg-white/90 border-0 shadow-lg" />
            </Carousel>
             <div className="flex justify-center mt-4 space-x-2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleThumbClick(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === current ? 'bg-orange-600 w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
                        aria-label={`Go to image ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductImageCarousel;
