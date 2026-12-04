import "./src/config/env.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import prisma, { connectDB } from "./src/db/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import auctionRoutes from "./src/routes/auction.routes.js";
import userRoutes from "./src/routes/user.routes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

app.use("/api/auth", authRoutes);
app.use("/api/auctions", auctionRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  connectDB();
});