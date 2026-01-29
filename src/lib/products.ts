
import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(p => p.id === id) || PlaceHolderImages[0];

export const products: Product[] = [
  {
    id: 'prod_017',
    name: 'Ar condicionado Britânia 2 em 1 portátil - BIVOLT',
    slug: 'special-offer',
    description: 'Transforme seu quarto com esse mini ar condicionado 2 em 1 da britânia! Perfeito para ambientes pequenos e compactos. Aparelho bivolt de fácil instalação sem precisar de suporte técnico. 1 ano de garantia ofertado pela plataforma e mais um ano pela fábrica.',
    price: 109.90,
    originalPrice: 270.90,
    category: 'Eletrodomésticos',
    rating: 4.9,
    reviews: 1247,
    imageUrl: 'https://bucket-production-a991.up.railway.app/dutty/products/2699e706-2b1b-45c0-bc4f-be3f4fabc531/1764394441450-Captura%20de%20tela%202025-11-29%20021739.png',
    images: [
      { imageUrl: 'https://eletroprime.store/lovable-uploads/8e1828f4-ead8-4ceb-944e-bc1b36295c24.png', alt: 'Ar condicionado Britânia' },
      { imageUrl: 'https://eletroprime.store/lovable-uploads/3158d6a9-a80e-4bc7-9145-d9812995017b.png', alt: 'Ar condicionado Britânia' },
      { imageUrl: 'https://eletroprime.store/lovable-uploads/89fe3f35-518a-4cbc-9174-00b1db7308a1.png', alt: 'Ar condicionado Britânia' },
      { imageUrl: 'https://eletroprime.store/lovable-uploads/eaa4882e-9ba2-47ac-9def-af5a323ff3d4.png', alt: 'Ar condicionado Britânia' },
      { imageUrl: 'https://eletroprime.store/lovable-uploads/8368b0d5-b5bf-4c7b-9fdd-8b125f5968d3.png', alt: 'Ar condicionado Britânia' },
    ],
    imageHint: getImage('special-offer-1').imageHint,
    details: [
      "01 Ar condicionado 2 em 1 Britânia",
    ]
  },
];
