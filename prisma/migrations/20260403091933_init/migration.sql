-- CreateTable
CREATE TABLE "Sharelink" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "folderId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Sharelink_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Sharelink_folderId_idx" ON "Sharelink"("folderId");

-- AddForeignKey
ALTER TABLE "Sharelink" ADD CONSTRAINT "Sharelink_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
