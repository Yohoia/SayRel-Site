"use client";

import { content } from "@/lib/content";

import Image from "next/image";
import { motion } from "framer-motion";

const appIcons = [
  "github", "canva", "Microsoft_Copilot", "PDFelement", "mail", "Nitro_PDF_Pro",
  "PDF_Expert", "Notability", "PDF_Reader", "onenote", "teams", "outlook",
  "zoom", "things", "OneDrive", "Foxit_PDF_Editor", "Joplin", "Microsoft_Excel",
  "Cursor", "Microsoft_PowerPoint", "PDF_Editor_Master", "Hinge_Dating", "Obsidian",
  "FineReader_Pro", "Telegram", "imessage", "ChatBox_AI", "QuarkXPress", "Bear",
  "Adobe_Acrobat_Reader", "Amazon_Kindle", "ins", "arc", "superhuman", "perplexity",
];

export default function Platforms() {
  const t = content;

  return (
    <section className="pb-[228px]">
      <div className="mx-auto max-w-[1440px] px-5 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
        >
          {t.platforms.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-[875px] text-lg leading-[28px] text-muted"
        >
          {t.platforms.sub}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 overflow-hidden rounded-3xl border border-line bg-[#f7f6f5] py-10"
        >
          <div className="flex flex-wrap justify-center gap-5 px-5">
            {appIcons.map((name) => (
              <Image
                key={name}
                src={`/homepage/appIcons/${name}.webp`}
                alt={name}
                width={52}
                height={52}
                className="h-[50px] w-[50px] rounded-xl"
              />
            ))}
          </div>
        </motion.div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {t.platforms.systems.map((system) => (
            <span
              key={system}
              className="rounded-full border border-line bg-white px-5 py-2 text-sm text-muted"
            >
              {system}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
