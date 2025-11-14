export interface Dish{
    id: number;
    name: string;
    status: boolean;
    image: string | null;
    price: number | null;
    sold: number | null;
}

export interface DishInput{
    name: string;
    status: boolean;
    image: string | null;
    price: number | null;
}