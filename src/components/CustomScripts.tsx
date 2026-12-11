import Script from "next/script";

type ParsedScript = {
  src?: string;
  body: string;
  async?: boolean;
  defer?: boolean;
};

/**
 * Extracts all <script ...>...</script> tags from a raw HTML snippet so multiple
 * scripts separated by newlines/enter spaces all execute cleanly.
 */
function parseScripts(raw: string): ParsedScript[] {
  const list: ParsedScript[] = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    const attrs = m[1] ?? "";
    const body = (m[2] ?? "").trim();
    const srcMatch = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(attrs);
    const hasAsync = /\basync\b/i.test(attrs);
    const hasDefer = /\bdefer\b/i.test(attrs);
    if (srcMatch?.[1] || body) {
      list.push({ src: srcMatch?.[1], body, async: hasAsync, defer: hasDefer });
    }
  }
  return list;
}

/** Rendered inside <head> for Google Analytics, GTM head snippet, and custom header scripts. */
export function HeadScripts({
  gaId,
  gtmId,
  headScripts,
}: {
  gaId?: string;
  gtmId?: string;
  headScripts?: string;
}) {
  const ga = gaId?.trim();
  const gtm = gtmId?.trim();
  const custom = headScripts ? parseScripts(headScripts) : [];

  return (
    <>
      {ga && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga.replace(/'/g, "\\'")}');`,
            }}
          />
        </>
      )}
      {gtm && (
        // eslint-disable-next-line @next/next/next-script-for-ga
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm.replace(/'/g, "\\'")}');`,
          }}
        />
      )}
      {custom.map((s, i) =>
        s.src ? (
          <script
            key={`head-src-${i}`}
            src={s.src}
            async={s.async}
            defer={s.defer}
          />
        ) : (
          <script
            key={`head-inline-${i}`}
            dangerouslySetInnerHTML={{ __html: s.body }}
          />
        ),
      )}
    </>
  );
}

/** Rendered inside <body> (before </body>) for GTM noscript and custom footer/body scripts. */
export function BodyScripts({
  gtmId,
  bodyScripts,
}: {
  gtmId?: string;
  bodyScripts?: string;
}) {
  const gtm = gtmId?.trim();
  const custom = bodyScripts ? parseScripts(bodyScripts) : [];

  return (
    <>
      {gtm && (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtm)}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      )}
      {custom.map((s, i) =>
        s.src ? (
          <Script
            key={`body-src-${i}`}
            id={`custom-body-${i}`}
            src={s.src}
            strategy="lazyOnload"
            async={s.async}
            defer={s.defer}
          />
        ) : (
          <Script key={`body-inline-${i}`} id={`custom-body-${i}`} strategy="lazyOnload">
            {s.body}
          </Script>
        ),
      )}
    </>
  );
}
