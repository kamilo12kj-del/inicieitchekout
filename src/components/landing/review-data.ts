
export const reviews = [
    { name: "Carlos Mendes", rating: 5, comment: "Ele é ótimo gostei que vou comprar mas 2.", image: "https://bucket-production-a991.up.railway.app/dutty/feedback/1764907644763-1764620398954-f9b7eb41-115e-4168-bf49-18f176e85250.png", location: "Salvador - BA", productImage: "https://eletroprime.store/lovable-uploads/6848dc32-4635-42dc-9850-898aa8d19215.png" },
    { name: "José Santos", rating: 5, comment: "Amei é compacto, fácil de usar e esfria bem rápido o ambiente,valeu a pena ter comprado.", image: "https://bucket-production-a991.up.railway.app/dutty/feedback/1764907645168-1764620399322-3050a206-4579-44ff-98a6-ab8d93ec9242.png", location: "Campinas - SP", productImage: "https://eletroprime.store/lovable-uploads/f81d8f29-d64e-40a6-95b3-b00ef882f89f.png" },
    { name: "Luciene Santos", rating: 5, comment: "Compacto e ideal, para ambientes, pequenos como para apartamento. Satisfeito com a compra.", image: "https://bucket-production-a991.up.railway.app/dutty/feedback/1764907644763-1764620398954-f9b7eb41-115e-4168-bf49-18f176e85250.png", location: "Fortaleza - CE", productImage: "https://eletroprime.store/lovable-uploads/bf9bfee3-f43b-4ee1-972a-bd768eedaa7a.png" },
    { name: "Maria Augusta", rating: 5, comment: "Entrega rápida, bem embalado, boa qualidade, recomendo.", image: "https://bucket-production-a991.up.railway.app/dutty/feedback/1764907645168-1764620399322-3050a206-4579-44ff-98a6-ab8d93ec9242.png", location: "Belo Horizonte - MG", productImage: "https://eletroprime.store/lovable-uploads/63b6ffce-fe37-4b93-9512-b95c755be802.png" },
    { name: "Antônio Silva", rating: 5, comment: "Ele é ótimo principalmente para quartos e áreas menores eu indico demais", image: "https://bucket-production-a991.up.railway.app/dutty/feedback/1764907646130-1764620400149-5aa0c82c-e71d-41b1-8e1a-23a526064b7f.png", location: "Manaus - AM", productImage: "https://eletroprime.store/lovable-uploads/14337539-3779-44f4-a544-8066ecaabd64.png" }
];

export const ratingsSummary = [
    { stars: 5, count: 1115 },
    { stars: 4, count: 132 },
    { stars: 3, count: 7 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 }
];

export const totalReviews = ratingsSummary.reduce((acc, rating) => acc + rating.count, 0);
