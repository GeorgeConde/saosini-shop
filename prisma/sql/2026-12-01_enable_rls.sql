-- Lock down the Supabase Data API (PostgREST) for the anon/authenticated keys.
--
-- Why: the AgroApp Android APK is publicly downloadable and ships the anon
-- key; with RLS off every table (User, Order, ...) was readable and writable
-- through https://<ref>.supabase.co/rest/v1/*, and anon even had TRUNCATE.
--
-- The website is unaffected: Prisma connects as "postgres", which has
-- BYPASSRLS. The app keeps working: it only reads Product (+ embedded
-- ProductImage/ProductVideo) and writes breeding-stock products, images and
-- videos, which the policies below allow.
--
-- Apply once with: node --env-file=.env.local scripts/apply_sql.js prisma/sql/2026-12-01_enable_rls.sql

BEGIN;

-- 1) RLS on for every table in public.
ALTER TABLE "Account"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE "BlogCategory"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "BlogPost"          ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Category"          ENABLE ROW LEVEL SECURITY;
ALTER TABLE "GalleryItem"       ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Order"             ENABLE ROW LEVEL SECURITY;
ALTER TABLE "OrderItem"         ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Product"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductImage"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProductVideo"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "RateLimitHit"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ShippingZone"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "User"              ENABLE ROW LEVEL SECURITY;
ALTER TABLE "VerificationToken" ENABLE ROW LEVEL SECURITY;

-- 2) Privileges RLS does not cover (TRUNCATE ignores RLS) and tables the app
--    never touches: no access at all for the public keys.
REVOKE TRUNCATE, REFERENCES, TRIGGER ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON "Account", "BlogCategory", "BlogPost", "Category", "GalleryItem",
              "Order", "OrderItem", "RateLimitHit", "Session", "ShippingZone",
              "User", "VerificationToken"
       FROM anon, authenticated;

-- New tables created by Prisma (courses, accounts, ...) are not exposed to
-- the public keys unless a later migration grants it explicitly.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;

-- 3) What the app needs: breeding-stock products only.
DROP POLICY IF EXISTS app_product_read   ON "Product";
DROP POLICY IF EXISTS app_product_insert ON "Product";
DROP POLICY IF EXISTS app_product_update ON "Product";
DROP POLICY IF EXISTS app_product_delete ON "Product";
CREATE POLICY app_product_read   ON "Product" FOR SELECT TO anon USING (true);
CREATE POLICY app_product_insert ON "Product" FOR INSERT TO anon
    WITH CHECK (type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL'));
CREATE POLICY app_product_update ON "Product" FOR UPDATE TO anon
    USING (type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL'))
    WITH CHECK (type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL'));
CREATE POLICY app_product_delete ON "Product" FOR DELETE TO anon
    USING (type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL'));

DROP POLICY IF EXISTS app_image_read  ON "ProductImage";
DROP POLICY IF EXISTS app_image_write ON "ProductImage";
CREATE POLICY app_image_read  ON "ProductImage" FOR SELECT TO anon USING (true);
CREATE POLICY app_image_write ON "ProductImage" FOR ALL TO anon
    USING (EXISTS (SELECT 1 FROM "Product" p WHERE p.id = "productId" AND p.type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL')))
    WITH CHECK (EXISTS (SELECT 1 FROM "Product" p WHERE p.id = "productId" AND p.type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL')));

DROP POLICY IF EXISTS app_video_read  ON "ProductVideo";
DROP POLICY IF EXISTS app_video_write ON "ProductVideo";
CREATE POLICY app_video_read  ON "ProductVideo" FOR SELECT TO anon USING (true);
CREATE POLICY app_video_write ON "ProductVideo" FOR ALL TO anon
    USING (EXISTS (SELECT 1 FROM "Product" p WHERE p.id = "productId" AND p.type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL')))
    WITH CHECK (EXISTS (SELECT 1 FROM "Product" p WHERE p.id = "productId" AND p.type IN ('REPRODUCTOR_PREMIUM', 'REPRODUCTOR_COMERCIAL')));

COMMIT;
