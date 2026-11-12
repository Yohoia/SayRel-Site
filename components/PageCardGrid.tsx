"use client";

import { motion } from "framer-motion";

type PageCardGridProps = {
  items: { title: string; desc: string }[];
  variant?: "light" | "dark";
};

export default function PageCardGrid({
  items,
  variant = "light",
}: PageCardGridProps) {
  const dark = variant === "dark";

  return (
    <div className="grid gap-px border bg-line md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.04 }}
          className={`p-8 ${dark ? "bg-dock text-paper" : "bg-paper"}`}
        >
          <span className="font-mono text-xs text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="mt-4 text-lg font-medium">{item.title}</h2>
          <p
            className={`mt-2 text-sm ${dark ? "text-paper/60" : "text-muted"}`}
          >
            {item.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
