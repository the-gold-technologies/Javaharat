import { getCrawlConfig } from "@/lib/cms/content";

export async function GET() {
  const cfg = await getCrawlConfig();
  return new Response(cfg.robotsTxt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
