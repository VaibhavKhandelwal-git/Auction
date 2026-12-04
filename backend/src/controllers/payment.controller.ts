import asyncHandler from "../utils/asyncHandler.js";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import prisma from "../db/db.js";


const adminCreditWallet = asyncHandler(async (req, res) => {
    const { userId, amount } = req.body;

    const creditAmount = Number(amount);

    if (!userId || !Number.isSafeInteger(creditAmount) || creditAmount <= 0) {
        throw new apiError(400, "Valid userId and amount are required");
    }

    const wallet = await prisma.wallet.findUnique({
        where: { userId }
    });

    if (!wallet) {
        throw new apiError(404, "Wallet Not Found");
    }

    const UpdatedWallet = await prisma.wallet.update({
        where: { id: wallet.id },
        data: {
            balance: {
                increment: creditAmount
            }
        }
    });

    return res
        .status(200)
        .json(new apiResponse(200, UpdatedWallet, "Wallet Credited Successfully"));
});

const adminDebitWallet = asyncHandler(async (req, res) => {
    const { userId, amount } = req.body;

    const debitAmount = Number(amount);

    if (!userId || !Number.isSafeInteger(debitAmount) || debitAmount <= 0) {
        throw new apiError(400, "Valid userId and amount are required");
    }

    const wallet = await prisma.wallet.findUnique({
        where: { userId }
    });

    if (!wallet) {
        throw new apiError(404, "Wallet Not Found");
    }

    const updated = await prisma.wallet.updateMany({
        where: {
            id: wallet.id,
            balance: {
                gte: debitAmount
            }
        },
        data: {
            balance: {
                decrement: debitAmount
            }
        }
    });

    if (updated.count === 0) {
        throw new apiError(400, "Insufficient Wallet Balance");
    }

    const updatedWallet = await prisma.wallet.findUnique({
        where: { id: wallet.id }
    });

    return res
        .status(200)
        .json(new apiResponse(200, updatedWallet, "Wallet Debited Successfully"));
});


export { adminCreditWallet, adminDebitWallet };