-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ResourcePage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "imageUrl" TEXT,
    "fileUrl" TEXT,
    "gated" BOOLEAN NOT NULL DEFAULT false,
    "readingTime" INTEGER NOT NULL DEFAULT 1,
    "content" JSONB NOT NULL,
    "author" JSONB,
    "tags" JSONB,
    "seo" JSONB,
    "metadata" JSONB,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_ResourcePage" ("author", "content", "createdAt", "excerpt", "fileUrl", "id", "imageUrl", "locale", "metadata", "publishedAt", "seo", "slug", "tags", "title", "type", "updatedAt") SELECT "author", "content", "createdAt", "excerpt", "fileUrl", "id", "imageUrl", "locale", "metadata", "publishedAt", "seo", "slug", "tags", "title", "type", "updatedAt" FROM "ResourcePage";
DROP TABLE "ResourcePage";
ALTER TABLE "new_ResourcePage" RENAME TO "ResourcePage";
CREATE INDEX "ResourcePage_type_publishedAt_idx" ON "ResourcePage"("type", "publishedAt" DESC);
CREATE INDEX "ResourcePage_publishedAt_idx" ON "ResourcePage"("publishedAt" DESC);
CREATE UNIQUE INDEX "ResourcePage_type_slug_key" ON "ResourcePage"("type", "slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
