import type { Dish, DishInput } from "$lib/server/types/dish";
import { eq } from "drizzle-orm";
import { db } from "./index";
import { dishes } from "./schema";


export const addDish = async(data: DishInput): Promise<Dish> => {
    const result = await db
                        .insert(dishes)
                        .values(data)
                        .returning();
    return result[0];
}

export const getAllDishes = async(): Promise<Dish[]> => {
    const result = await db
                        .select()
                        .from(dishes);
    return result;
}

export const getDishById = async(id: number): Promise<Dish> => {
    const result = await db
                        .select()   
                        .from(dishes)
                        .where(eq(dishes.id, id));
    if(!result || result.length === 0)
    {
        throw new Error(`Dish not found`);
    }
    return result[0];
}

export const updateDish = async(id: number, data: Partial<DishInput>): Promise<Dish> => {
    const result = await db
                        .update(dishes)
                        .set(data)
                        .where(eq(dishes.id, id))
                        .returning();
    if(!result || result.length === 0)
    {
        throw new Error(`Dish not found`);
    }
    return result[0];
}

export const deleteDish = async(id: number): Promise<void> => {
    const result = await db 
                        .delete(dishes)
                        .where(eq(dishes.id, id))
                        .returning()

    if(!result || result.length === 0)
    {
        throw new Error(`Dish with id ${id} not found`);
    }
}
