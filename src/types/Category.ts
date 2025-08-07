import { type Food } from "./Food";

export interface Category {
    id: string | '';    
    name: string;
    type: string;
    description?: string;
    image?: string;
    foods?: Food[];
    isBestSeller?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}