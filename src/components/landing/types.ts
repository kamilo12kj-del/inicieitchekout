
export interface Review {
    name: string;
    rating: number;
    comment: string;
    image: string;
    location: string;
    productImage: string;
}

export interface RatingSummary {
    stars: number;
    count: number;
}
