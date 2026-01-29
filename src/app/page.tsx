
'use client';
import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import {
  ArrowLeft,
  Share2,
  Zap,
  Shield,
  Truck,
  Gift,
  MessageCircle,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import Image from 'next/image';

import { Button } from '@/components/ui/button';

import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import { reviews, ratingsSummary, totalReviews } from '@/components/landing/review-data';
import PurchaseModal from '@/components/landing/purchase-modal';

const ChatModal = lazy(() => import('@/components/landing/chat-modal'));
const SellerInfoModal = lazy(() => import('@/components/landing/seller-info-modal'));
const PolicyModal = lazy(() => import('@/components/landing/policy-modal'));
const ImageModal = lazy(() => import('@/components/landing/image-modal'));
const CountdownTimer = lazy(() => import('@/components/landing/countdown-timer'));
const ProductImageCarousel = lazy(() => import('@/components/landing/product-image-carousel'));
const ReviewsSection = lazy(() => import('@/components/landing/reviews-section'));
const ProductInfo = lazy(() => import('@/components/landing/product-info'));
const SellerInfo = lazy(() => import('@/components/landing/seller-info'));
const ProductDescription = lazy(() => import('@/components/landing/product-description'));
const LandingFooter = lazy(() => import('@/components/landing/footer'));


const product = products.find(p => p.slug === 'special-offer');


const useFloatingBar = () => {
    const [isFloating, setIsFloating] = useState(false);
    const footerRef = useRef<HTMLDivElement>(null);

     useEffect(() => {
        const handleScroll = () => {
            if (!footerRef.current) return;
            const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            const footerTop = footerRef.current.offsetTop;
            const isScrolledBeforeFooter = scrollPosition + windowHeight < footerTop + 150;
            setIsFloating(isScrolledBeforeFooter);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return { isFloating, footerRef };
}


export default function SpecialOfferPage() {
    const router = useRouter();
    const [isChatOpen, setChatOpen] = useState(false);
    const [isSellerInfoOpen, setSellerInfoOpen] = useState(false);
    const [isPurchaseOpen, setPurchaseOpen] = useState(false);
    const [isPolicyOpen, setPolicyOpen] = useState<string | null>(null);
    const [expandedImage, setExpandedImage] = useState<string | null>(null);
    const { isFloating, footerRef } = useFloatingBar();
    const floatingBarRef = useRef<HTMLDivElement>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);


    if (!product) {
        notFound();
    }
    
    return (
        <div className="min-h-screen bg-white">
            <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => router.back()} aria-label="Voltar">
                            <ArrowLeft className="w-6 h-6 text-gray-600" />
                        </button>
                        <span className="font-medium text-gray-900">Produto</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button aria-label="Compartilhar">
                           <Share2 className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
            </header>

            <Suspense fallback={<div className="w-full h-80 bg-gray-200 animate-pulse" />}>
                <ProductImageCarousel images={product.images} />
            </Suspense>

            <div className="bg-orange-600 text-white px-4 py-3 mx-4 rounded-lg mt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold leading-none">R$ {product.price.toFixed(2).split('.')[0]}</span>
                        <span className="text-xl font-bold">,{product.price.toFixed(2).split('.')[1]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span className="uppercase text-xs font-black tracking-wide bg-white/10 border border-white/20 rounded px-2 py-1">OFERTA RELÂMPAGO!</span>
                    </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                    {product.originalPrice && <span className="opacity-90 line-through">R$ {product.originalPrice.toFixed(2).replace('.',',')}</span>}
                    {product.originalPrice && (
                    <div className="flex items-center gap-2">
                        <span className="bg-white/10 rounded px-2 py-1">Economize até {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%</span>
                        <span className="opacity-90">Termina em</span>
                        {isClient ? <Suspense fallback={<span className="font-bold">...</span>}><CountdownTimer compact={true} /></Suspense> : <span className="font-bold">...</span>}
                    </div>
                    )}
                </div>
            </div>

            <div className="px-4 py-4">
                <Suspense>
                    <ProductInfo product={product} />
                </Suspense>

                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="flex items-center gap-2 bg-green-50 p-3 rounded-lg"><Shield className="w-4 h-4 text-green-600" /><span className="text-xs font-medium text-green-700">Compra Segura</span></div>
                    <div className="flex items-center gap-2 bg-blue-50 p-3 rounded-lg"><Truck className="w-4 h-4 text-blue-600" /><span className="text-xs font-medium text-blue-700">Frete Grátis</span></div>
                    <div className="flex items-center gap-2 bg-purple-50 p-3 rounded-lg"><Gift className="w-4 h-4 text-purple-600" /><span className="text-xs font-medium text-purple-700">12 meses garantia</span></div>
                    <div className="flex items-center gap-2 bg-yellow-50 p-3 rounded-lg"><MessageCircle className="w-4 h-4 text-yellow-600" /><span className="text-xs font-medium text-yellow-700">Suporte 24h</span></div>
                </div>
                
                <Suspense>
                    <ReviewsSection reviews={reviews} ratingsSummary={ratingsSummary} totalReviews={totalReviews} onImageClick={setExpandedImage}/>
                </Suspense>

                <Suspense>
                    <SellerInfo onSellerInfoOpen={() => setSellerInfoOpen(true)} />
                </Suspense>

                <Suspense>
                    <ProductDescription product={product} />
                </Suspense>
            </div>
            
            <div ref={floatingBarRef} style={{ height: isFloating ? '88px' : '0px' }} aria-hidden="true"></div>

            {isFloating && (
              <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
                  <div className="flex items-center gap-2">
                      <div className="flex-1">
                          {product.originalPrice && <div className="text-xs text-gray-500 line-through">R$ {product.originalPrice.toFixed(2).replace('.',',')}</div>}
                          <div className="text-lg font-bold text-orange-600">R$ {product.price.toFixed(2).replace('.',',')}</div>
                      </div>
                      <div className="flex items-center gap-2">
                           <Button variant="outline" size="sm" className="flex items-center gap-1 px-3 py-2" onClick={() => setChatOpen(true)}>
                              <MessageCircle className="w-4 h-4"/>
                              <span className="text-xs">Chat</span>
                           </Button>
                           <Button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-full font-medium" onClick={() => setPurchaseOpen(true)}>
                              <span className="text-sm">Comprar Agora</span>
                           </Button>
                      </div>
                  </div>
              </div>
            )}
            
            <div ref={footerRef}>
                <Suspense>
                    <LandingFooter onPolicyClick={setPolicyOpen} />
                </Suspense>
            </div>

            <Suspense>
                {isChatOpen && <ChatModal isOpen={isChatOpen} onClose={() => setChatOpen(false)} />}
                {isSellerInfoOpen && <SellerInfoModal isOpen={isSellerInfoOpen} onClose={() => setSellerInfoOpen(false)} />}
                {isPurchaseOpen && <PurchaseModal isOpen={isPurchaseOpen} onClose={() => setPurchaseOpen(false)} product={product} />}
                {expandedImage && <ImageModal isOpen={!!expandedImage} src={expandedImage} onOpenChange={(open) => !open && setExpandedImage(null)} />}
                {isPolicyOpen && <PolicyModal isOpen={!!isPolicyOpen} onClose={() => setPolicyOpen(null)} type={isPolicyOpen} />}
            </Suspense>
        </div>
    );
}
