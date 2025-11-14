import { json } from "@sveltejs/kit";

export const handleError = (error: unknown) => {
    if(error instanceof Error)
    {
        return json({message: error.message}, {status: 400});
    }

    return json({message: "Server error"}, {status: 500});
}