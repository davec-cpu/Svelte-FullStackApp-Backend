import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { addNewDish, listAllAvailableDishes } from "$lib/server/services/dishService";
import type { DishInput } from "$lib/server/types/dish";
import { handleError } from "$lib/server/utils/handleError";

export const POST: RequestHandler = async({request, cookies}) => {
    try{
        const data: DishInput = await request.json();
        console.log("DishInput");
        console.log(data);

        if(!data.name)
        {
            return json({message: "Dish name is required"}, {status: 400});
        }

        if(!data.status)
        {
            return json({message: "Status is required"}, {status: 400});
        }
        const newDish = await addNewDish(data);
        return json({message: "Dish input", dish: newDish}, {status: 201});

    }catch(error: unknown){
        return handleError(error);
    }
}

export const GET: RequestHandler = async() => {
    try{
        const dishes = await listAllAvailableDishes();
        return json({dish: dishes}, {status: 200});
    }catch(error: unknown)
    {
        return handleError(error);
    }
}