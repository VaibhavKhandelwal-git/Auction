import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import prisma from "../db/db.js";
import bcrypt from "bcrypt";
import { generateTokens } from "../utils/generateToken.js";
import cookieOptions from "../utils/cookieConfig.js";

const login = asyncHandler(async(req,res)=>{
    const { email, password } = req.body;

    if(!email?.trim() || !password?.trim()){
        throw new apiError(400,"Email and Password are required");
    }

    const user = await prisma.user.findUnique({
        where:{email:email.trim()}
    })

    if(!user){
        throw new apiError(401,"Invalid Email or Password");
    }

    const ispasswordValid = await bcrypt.compare(password, user.password);

    if(!ispasswordValid){
        throw new apiError(401,"Invalid Email or Password");
    }

    const { accessToken, refreshToken } = await generateTokens(user.id);

    const userData = await prisma.user.findUnique({
        where: { id: user.id },
        omit: {
            password: true,
            refreshToken: true
        },
        include:{
            wallet:{
                select:{
                    balance:true
                }
            }
        }
    });

    return res
    .cookie("accessToken", accessToken, {
        ...cookieOptions,
        maxAge: 15 * 60 * 1000
    })
    .cookie("refreshToken", refreshToken, {
        ...cookieOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
    .status(200)
    .json(new apiResponse(200, userData, "Login Successful"));





});

const logout = asyncHandler(async (req, res) => {

    const user = (req as any).user;
    await prisma.user.update({
        where: { id: user.id },
        data: {
            refreshToken: null
        }
    });

    return res
        .clearCookie("accessToken", cookieOptions)
        .clearCookie("refreshToken", cookieOptions)
        .status(200)
        .json(
            new apiResponse(200, {}, "User logged out successfully")
        );
});

const signup = asyncHandler(async (req, res) => {
    const { username, fullname, email, password } = req.body;

    if (!username?.trim() || !email?.trim() || !password?.trim() || !fullname?.trim()) {
        throw new apiError(400, "All fields are required");
    }

    if (password.length < 6) {
        throw new apiError(400, "Password must be at least 6 characters long");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new apiError(400, "Invalid email format");
    }

    const existingUser = await prisma.user.findFirst({
        where: {
            OR: [{ email: email.trim() }, { username: username.trim() }]
        }
    });

    if (existingUser) {
        throw new apiError(400, "User Already Exists");
    }

    const newUser = await prisma.user.create({
        data: {
            username: username.trim(),
            fullName: fullname.trim(),
            email: email.trim(),
            password: await bcrypt.hash(password, 10),
            wallet:{
                create:{}
            }
        }
    });

    const { accessToken, refreshToken } = await generateTokens(newUser.id);

    const user = await prisma.user.findUnique({
        where: { id: newUser.id },
        omit: {
            password: true,
            refreshToken: true
        },
        include:{
            wallet:{
                select:{
                    balance:true
                }
            }
        }
    });

    return res
        .cookie("accessToken", accessToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000
        })
        .cookie("refreshToken", refreshToken, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        .status(201)
        .json(new apiResponse(201, user, "User Created Successfully"));
});

const refreshToken = asyncHandler(async(req,res)=>{
    const {accessToken, refreshToken} = await generateTokens((req as any).user.id);
    const userData = await prisma.user.findUnique({
        where: { id: (req as any).user.id },
        omit: {
            password: true,
            refreshToken: true
        }
    });

    return res
        .cookie("accessToken", accessToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000
        })
        .cookie("refreshToken", refreshToken, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        .status(200)
        .json(new apiResponse(200, userData, "Tokens refreshed successfully"));
});

const checkAuth = asyncHandler(async (req, res) => {
    const user = (req as any).user;

    return res
        .status(200)
        .json(new apiResponse(200, user, "User fetched successfully"));
});

export { login, logout, signup, refreshToken, checkAuth };