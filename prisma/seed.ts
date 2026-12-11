/**
 * Fills an empty CMS database with the launch catalogue and the pages' original SEO.
 * Safe to run again: it never overwrites what has been edited in the CMS.
 *
 *   npm run db:seed
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { categories, seedProducts } from "../src/data/products";
import { defaultSeo } from "../src/lib/cms/defaults";
import { pageKeys } from "../src/lib/cms/types";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  if ((await db.category.count()) === 0) {
    await db.category.createMany({
      data: categories.map((c, i) => ({
        id: c.id,
        name: c.name,
        line: c.line,
        cover: c.cover,
        position: i,
      })),
    });
    console.log(`Added ${categories.length} collections.`);
  } else {
    console.log("Collections already present — left as they are.");
  }

  if ((await db.product.count()) === 0) {
    const covers = new Set(categories.map((c) => c.cover));
    await db.product.createMany({
      data: seedProducts.map((p, i) => ({
        code: p.code,
        name: p.name,
        category: p.category,
        metal: p.metal,
        price: p.price ?? null,
        images: [p.image, ...(p.more ?? [])],
        position: i,
        menuFeatured: covers.has(p.image),
      })),
    });
    console.log(`Added ${seedProducts.length} products.`);
  } else {
    console.log("Products already present — left as they are.");
  }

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
      };
    }),
    skipDuplicates: true,
  });
  console.log(`Added SEO for ${seo.count} page(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
