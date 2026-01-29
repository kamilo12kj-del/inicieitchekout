
'use client';

import React from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const ImageModal = ({ isOpen, src, alt = "Imagem ampliada", onOpenChange }: { isOpen: boolean, src: string | null, alt?: string, onOpenChange: (open: boolean) => void }) => {
    if (!src) return null;
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[90vw] sm:max-w-2xl p-0 border-0 bg-transparent shadow-none">
                <Image src={src} alt={alt} width={800} height={800} className="w-full h-auto rounded-lg" />
            </DialogContent>
        </Dialog>
    );
};

export default ImageModal;
