export interface Food {
    id: number | '';
    name: string;
    description: string;
    cookTime: string;
    rating?: number;
    price: number;
    priceAffterDiscount?: number;
    discount?: number;
    image: string;
    category: string;
    isBestSeller?: boolean;
}