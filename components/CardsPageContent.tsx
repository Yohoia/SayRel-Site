"use client";

import { content } from "@/lib/content";

import { motion } from "framer-motion";

type Props = {
  page: "quickstart" | "releaseNotes";
};

export default function CardsPageContent({ page }: Props) {
  const t = content;
  const items = t.pages[page].cards;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-[1440px] px-5">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              className="rounded-[32px] bg-[#77777708] p-8"
            >
              <h2 className="text-[30px] leading-[35px] font-bold text-ink">
                {item.title}
              </h2>
              <p className="mt-3 text-lg leading-[28px] text-muted">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
