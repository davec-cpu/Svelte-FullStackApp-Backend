import { env } from "$env/dynamic/private";
import { json } from "@sveltejs/kit";
import { addDish, deleteDish, getAllDishes, getDishById, updateDish } from "../db/dishes";
import type { Dish, DishInput } from "../types/dish";

export const addNewDish = async(data: DishInput): Promise<Dish> => {

    if(data.price !== null && data.price < 1000 ){
        throw new Error("Price must be more than 1000 VND");
    }
    const newDishData = {
        ...data,
        sold: 0
    };

    const newDish = await addDish(newDishData);

    return newDish;
}

export const getDishDetail = async(id: number): Promise<Dish> => {
    const dish = await getDishById(id);
    return dish;
}

export const listAllAvailableDishes = async(): Promise<Dish[]> => {
    const dishes = await getAllDishes();
    return dishes;
}

export const editDish = async(id: number, data: DishInput): Promise<Dish> => {
    const updatedDish = await updateDish(id, data);
    return updatedDish;
}

export const removeDish = async(id: number): Promise<{}> => {
    try{
        await deleteDish(id);
        return {message: "Dish deleted successfully"};
    }catch(error: unknown)
    {
        if(error instanceof Error)
        {
            return json({message: error.message}, {status: 400})
        }
        return json({message: "Server error"}, {status: 500});
    }
}

export const editDishAvailability = async(id: number): Promise<Dish> => {
    const dish = await getDishById(id);
    const updatedDish = await updateDish(id, {status: !dish.status});
    return updatedDish;
}