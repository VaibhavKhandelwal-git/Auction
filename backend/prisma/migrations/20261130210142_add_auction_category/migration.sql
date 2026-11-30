-- CreateEnum
CREATE TYPE "AuctionCategory" AS ENUM ('ELECTRONICS', 'GAMING', 'FASHION', 'COLLECTIBLES', 'SNEAKERS', 'FURNITURE', 'BOOKS_MANGA', 'OTHER');

-- AlterTable
ALTER TABLE "Auction" ADD COLUMN     "category" "AuctionCategory" NOT NULL DEFAULT 'OTHER';
