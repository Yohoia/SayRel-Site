"use client";

import { content } from "@/lib/content";

import { useState } from "react";

type Props = {
  quickstartHtml: string;
  setupHtml: string;
};

export default function GuidePage({ quickstartHtml, setupHtml }: Props) {
  const t = content;
  const [section, setSection] = useState<"quickstart" | "setup">("quickstart");

  return (
    <div className="mx-auto w-full max-w-[1088px] px-5 py-12">
      <h1 className="text-[48px] leading-[56px] font-medium text-ink">
        {t.nav.guide}
      </h1>
      <div className="mt-8 inline-flex rounded-full bg-[#7777770d] p-1">
        {(
          [
            ["quickstart", t.nav.quickstart],
            ["setup", t.nav.setup],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSection(key)}
            className={`rounded-full px-5 py-2 text-base transition-colors ${
              section === key
                ? "bg-white text-ink shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="[&_a]:text-ink [&_a]:underline [&_h1]:text-[48px] [&_h1]:font-medium [&_h1]:leading-[56px] [&_h2]:mt-16 [&_h2]:mb-4 [&_h2]:text-[30px] [&_h2]:font-bold [&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-[24px] [&_h3]:font-bold [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_li]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-5 [&_p]:text-[16px] [&_p]:leading-[25px] [&_p]:text-ink/70 [&_ul]:list-disc [&_ul]:pl-6 [&_video]:my-6 [&_video]:w-full [&_video]:rounded-2xl">
        {section === "quickstart" ? (
          <div
            className="quickstart-page [&_h1]:mt-0 [&_h1]:mb-4"
            dangerouslySetInnerHTML={{ __html: quickstartHtml }}
          />
        ) : (
          <div dangerouslySetInnerHTML={{ __html: setupHtml }} />
        )}
      </div>
    </div>
  );
}
