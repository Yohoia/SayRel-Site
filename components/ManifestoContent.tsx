"use client";

import { content } from "@/lib/content";

import PageCardGrid from "./PageCardGrid";

export default function ManifestoContent() {
  const t = content;

  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <PageCardGrid items={t.pages.manifesto.items} variant="dark" />
      </div>
    </section>
  );
}
