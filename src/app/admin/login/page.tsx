import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <section className="bg-plum text-ivory relative hidden overflow-hidden lg:block">
        <Image
          src="/products/HNS597.jpg"
          alt=""
          fill
          priority
          sizes="55vw"
          className="object-cover opacity-55"
        />
        <div className="from-plum via-plum/40 absolute inset-0 bg-linear-to-t to-transparent" />
        <div className="absolute inset-x-12 bottom-12">
          <p className="text-gold-soft text-xs tracking-[0.3em] uppercase">
            {site.name} · Content studio
          </p>
          <p className="font-display mt-3 max-w-md text-5xl leading-[1.05] font-light">
            Products and SEO, <em className="text-gold-soft">kept current.</em>
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Image
            src={`/${encodeURIComponent("Javaharat Final Logo Files")}/${encodeURIComponent("Javaharaat final logo B&W.png")}`}
            alt={site.name}
            width={5024}
            height={5134}
            className="h-20 w-auto"
            priority
          />
          <h1 className="font-display mt-8 text-4xl font-medium">Sign in</h1>
          <p className="text-ink/60 mt-1 text-sm">
            Manage the catalogue and page SEO of {site.name}.
          </p>
          <Suspense>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

/** Where to go after signing in (the page the visitor was sent here from). */
async function Form({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <LoginForm next={typeof next === "string" ? next : ""} />;
}
