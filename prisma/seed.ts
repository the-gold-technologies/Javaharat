/**
 * Resets the CMS database to default launch data (collections, products, SEO,
 * sitemap/robots config, and the default admin user from .env).
 *
 *   npm run seed
 */
import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { categories, seedProducts } from "../src/data/products";
import { defaultSeo } from "../src/lib/cms/defaults";
import { pageKeys } from "../src/lib/cms/types";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

const cloudinaryCovers: Record<string, string> = {
  rings:
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965334/kokalachi/products/hhpbg7zlxn6qbwbdqumm.webp",
  "rose-necklaces":
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965326/kokalachi/products/y2g9jydatsyc6drnqwsf.webp",
  "gold-necklaces":
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965331/kokalachi/products/emtjbgh7p0e8w9yfhaei.webp",
};

const cloudinaryImages: Record<string, string[]> = {
  "H-LR3445": [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965334/kokalachi/products/hhpbg7zlxn6qbwbdqumm.webp",
  ],
  "H-LR2364": [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965336/kokalachi/products/zcjp7hsebq07cwereepc.webp",
  ],
  ALR619: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965337/kokalachi/products/zwg4tugq6jtt9ofdlvhe.webp",
  ],
  "H-NS305": [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965287/kokalachi/products/qbf7fqgqtavv5phmvdjb.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965289/kokalachi/products/pysth1znlvoycswstr6b.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965291/kokalachi/products/mwywslsdpwkdus69dzwh.webp",
  ],
  "H-NS344": [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965292/kokalachi/products/djgbry2zmipiyozlg7jk.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965294/kokalachi/products/c4td8vrro0fybbces5km.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965295/kokalachi/products/mbwrj61vjfjvaske3i8v.webp",
  ],
  HNS550: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965296/kokalachi/products/jx921rbtudo59wzxutxi.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965296/kokalachi/products/dd2mddsfmdjobvoahf4k.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965297/kokalachi/products/xuhl1q1vjhrybvu87au6.webp",
  ],
  HNS588: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965299/kokalachi/products/e1hsttoiubkjhjr3aaff.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965300/kokalachi/products/zcdrp6qe2cy0iate8ym1.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965301/kokalachi/products/v9osulx3otj577pqqun4.webp",
  ],
  "H-NS355": [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965326/kokalachi/products/y2g9jydatsyc6drnqwsf.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965328/kokalachi/products/rbd7yd34z6pofoldfpku.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965329/kokalachi/products/odlmtrqdzx3tbxf5kftl.webp",
  ],
  ONS52: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965302/kokalachi/products/uxcuj0rykuwqi7gm75by.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965303/kokalachi/products/zgiisf020ktpfcnkixho.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965304/kokalachi/products/ubnpvielscxaqw0djree.webp",
  ],
  HNS597: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965305/kokalachi/products/mfwu5hifgwyve1lprcet.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965306/kokalachi/products/bavzouztro6fuuewdgti.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965309/kokalachi/products/llcfkaxarmqpte1mt3io.webp",
  ],
  DSET233: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965312/kokalachi/products/dnov7ikhofqgl0varbjm.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965314/kokalachi/products/xcsuwzxi4mvbcztfkcfl.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965316/kokalachi/products/v5zlihob9rtiuyh4ccza.webp",
  ],
  SRCH2688: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965331/kokalachi/products/emtjbgh7p0e8w9yfhaei.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965332/kokalachi/products/tidvliriaocn36y8lbkl.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965333/kokalachi/products/zsvd84x3ge6ghsfbmdkb.webp",
  ],
  DSET1828: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965317/kokalachi/products/ml3zhndbj3oihs1m1rtu.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965318/kokalachi/products/aurbqghz4oakktob3oe2.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965319/kokalachi/products/cx9venoee7pnw1skjou3.webp",
  ],
  DSET1967: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965320/kokalachi/products/gfbad66fjadzleffeph8.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965321/kokalachi/products/wgov0gtonfyt3tnbnmbf.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965322/kokalachi/products/ybaxklgaqaumcooc3d1l.webp",
  ],
  DSET1985: [
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965323/kokalachi/products/lp3yo7ax4o1h47wzliss.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965324/kokalachi/products/vsvib3chloh4zrdvqvy2.webp",
    "https://res.cloudinary.com/dpa93copz/image/upload/v1796965325/kokalachi/products/xjsvi20iulefglmmcegq.webp",
  ],
};

async function main() {
  await db.$transaction([
    db.product.deleteMany(),
    db.category.deleteMany(),
    db.pageSeo.deleteMany(),
    db.siteCrawlConfig.deleteMany(),
    db.adminUser.deleteMany(),
    db.activity.deleteMany(),
    db.contactEnquiry.deleteMany(),
  ]);
  console.log("Cleared existing database records.");

  await db.category.createMany({
    data: categories.map((c, i) => ({
      id: c.id,
      name: c.name,
      line: c.line,
      cover: cloudinaryCovers[c.id] ?? c.cover,
      position: i,
    })),
  });
  console.log(`Added ${categories.length} collections.`);

  const covers = new Set(Object.values(cloudinaryCovers));
  await db.product.createMany({
    data: seedProducts.map((p, i) => {
      const images = cloudinaryImages[p.code] ?? [p.image, ...(p.more ?? [])];
      return {
        code: p.code,
        name: p.name,
        category: p.category,
        metal: p.metal,
        price: p.price ?? null,
        images,
        position: i,
        menuFeatured: covers.has(images[0]),
      };
    }),
  });
  console.log(`Added ${seedProducts.length} products.`);

  const seo = await db.pageSeo.createMany({
    data: pageKeys.map((page) => {
      const s = defaultSeo[page];
      return {
        page,
        title: s.title,
        description: s.description,
        keywords: s.keywords,
        canonical: s.canonical,
        ogImage: s.ogImage,
        noIndex: s.noIndex,
        schema: s.schema,
        heroTag: s.heroTag,
        gaId: s.gaId,
        gtmId: s.gtmId,
        searchConsoleId: s.searchConsoleId,
        headScripts: s.headScripts,
        bodyScripts: s.bodyScripts,
      };
    }),
  });
  console.log(`Added SEO for ${seo.count} page(s).`);

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  await db.siteCrawlConfig.create({
    data: {
      id: "default",
      sitemapEnabled: true,
      includeProducts: true,
      robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml`,
    },
  });
  console.log("Added default Sitemap & Robots.txt config.");

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const salt = randomBytes(16).toString("hex");
    const passwordHash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
    await db.adminUser.create({
      data: {
        name: "Jvaharat Admin",
        email,
        passwordHash,
        tokenVersion: 1,
      },
    });
    console.log(`Added default admin user (${email}).`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
