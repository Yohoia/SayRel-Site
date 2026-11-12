import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ManifestoContent from "@/components/ManifestoContent";

export const metadata: Metadata = {
  title: "宣言 | SayRel",
  description: "SayRel 的产品原则：减少等待、尊重原文、融入现场、保护语音。",
};

export default function ManifestoPage() {
  return (
    <>
      <PageHero page="manifesto" />
      <ManifestoContent />
    </>
  );
}
