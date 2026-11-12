import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "关于 | SayRel",
  description: "了解 SayRel 的目标、输入理念与当前迭代阶段。",
};

export default function AboutPage() {
  return (
    <>
      <PageHero page="about" />
      <AboutContent />
    </>
  );
}
