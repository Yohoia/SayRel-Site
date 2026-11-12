"use client";

import { content } from "@/lib/content";

import { motion } from "framer-motion";

export default function AboutContent() {
  const t = content;

  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl space-y-8 px-6">
        {t.pages.about.paragraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="text-lg leading-relaxed text-muted"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
