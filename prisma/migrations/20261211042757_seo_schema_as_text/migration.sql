-- JSON-LD is stored as text so it keeps the admin's formatting and key order
-- (jsonb re-sorts keys). Existing values are pretty-printed; NULL becomes "".
ALTER TABLE "PageSeo" ALTER COLUMN "schema" SET DATA TYPE TEXT USING jsonb_pretty("schema");
UPDATE "PageSeo" SET "schema" = '' WHERE "schema" IS NULL;
ALTER TABLE "PageSeo" ALTER COLUMN "schema" SET DEFAULT '',
ALTER COLUMN "schema" SET NOT NULL;
