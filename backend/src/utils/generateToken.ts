import jwt from "jsonwebtoken";
import apiError from "./apiError.js";
import prisma from "../db/db.js";

const generateAccessToken = (user_id: string)=>{

    return jwt.sign(
        {id:user_id},
        process.env.ACCESS_TOKEN_SECRET!,
        {expiresIn : "15m"}
    );    
};

const generateRefreshToken = (user_id: string)=>{

    return jwt.sign(
        {id:user_id},
        process.env.REFRESH_TOKEN_SECRET!,
        {expiresIn : "7d"}
    );    
};

const generateTokens = async (user_id:string)=>{
    try{
    const accessToken = generateAccessToken (user_id);
    const refreshToken = generateRefreshToken (user_id);
    
    await prisma.user.update({
        where: { id: user_id },
        data: { refreshToken }
    });

    return { accessToken, refreshToken };

    } catch(error){
        throw new apiError(500, "Something went wrong while generating tokens");
    }

}

export { generateAccessToken, generateRefreshToken, generateTokens };