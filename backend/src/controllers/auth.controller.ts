import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import prisma from "../db/db.js";

const login = asyncHandler(async(req,res)=>{
    const { email, password } = req.body;

    if(!email?.trim() || !password?.trim()){
        throw new apiError(400,"Email and Password are required");
    }

    const user = await prisma.user.findFirst({
        where:{email:email.trim()}
    })

    if(!user){
        throw new apiError(404,"User not found");
    }
});