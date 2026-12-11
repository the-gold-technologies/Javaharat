import { pageSchema } from "@/lib/cms/content";
import type { PageKey } from "@/lib/cms/types";

/** The page's structured data (JSON-LD), as set in the CMS SEO tab. */
export default async function PageSchema({ page }: { page: PageKey }) {
  const json = await pageSchema(page);
  if (!json) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
