import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { editDish, editDishAvailability, removeDish } from "$lib/server/services/dishService";
import { getDishById, updateDish } from "$lib/server/db/dishes";
import type { DishInput } from "$lib/server/types/dish";
import { handleError } from "$lib/server/utils/handleError";

export const DELETE: RequestHandler = async ({params}) => {
    const id = Number(params.id);
    
    try{
        const result = "dvs";
        console.log('deleting in progress...');
        //const result = await removeDish(id);
        return json(result, {status: 200});
        
    }catch (error: unknown)
    {
        return handleError(error);
    }
}

export const GET: RequestHandler = async({params}) => {
    const id = Number(params.id);
    try{
        const result = await getDishById(id);
        return json(result, {status: 200})
    }catch (error: unknown)
    {
        return handleError(error);
    }
}

export const PUT: RequestHandler = async({params, request}) => {
    const id = Number(params.id)
    const data: DishInput = await request.json();
    try{
        const result = await editDish(id, data);
        return json(result, {status: 200});
    }catch(error: unknown)
    {
        return handleError(error);
    }
}

//patch status
export const PATCH: RequestHandler = async({params, request}) => {
    const id = Number(params.id);
    const data: Partial<DishInput> = {};
    try{
        const result = await editDishAvailability(id);
        return json(result, {status: 200});

    }catch(error: unknown)
    {
        return handleError(error);
    }
}