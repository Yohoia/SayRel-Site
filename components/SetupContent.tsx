"use client";

import { content } from "@/lib/content";

import { motion } from "framer-motion";

export default function SetupContent() {
  const t = content;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-[875px] px-5">
        <ol className="space-y-12">
          {t.pages.setup.sections.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-sm text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[30px] leading-[35px] font-bold text-ink">
                  {item.title}
                </h2>
              </div>
              <p className="mt-3 pl-10 text-lg leading-[28px] text-muted">
                {item.desc}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
