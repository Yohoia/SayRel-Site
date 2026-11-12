"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { content, type Content } from "@/lib/content";

type PageKey = keyof Content["pages"];

type PageHeroProps = {
  page: PageKey;
};

export default function PageHero({ page }: PageHeroProps) {
  const t = content;
  const pageContent = t.pages[page];
  const downloads = page === "downloads" ? t.pages.downloads : null;
  const primary = downloads
    ? {
        label: downloads.primary,
        href: "https://github.com/Yohoia/SayRel",
        external: true,
      }
    : { label: t.nav.cta, href: "/downloads" };
  const secondary = downloads
    ? { label: downloads.secondary, href: "/" }
    : undefined;

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm text-muted">{pageContent.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            {pageContent.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{pageContent.sub}</p>
          {secondary && (
            <div className="mt-10 flex flex-wrap gap-4">
              {primary.external ? (
                <a
                  href={primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ink px-6 py-3 text-paper transition-opacity hover:opacity-85"
                >
                  {primary.label}
                </a>
              ) : (
                <Link
                  href={primary.href}
                  className="rounded-full bg-ink px-6 py-3 text-paper transition-opacity hover:opacity-85"
                >
                  {primary.label}
                </Link>
              )}
              {secondary && (
                <Link
                  href={secondary.href}
                  className="rounded-full border border-line px-6 py-3 transition-colors hover:border-ink"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
