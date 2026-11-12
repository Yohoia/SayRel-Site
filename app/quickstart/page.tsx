import type { Metadata } from "next";
import TypelessHelpPage from "@/components/TypelessHelpPage";
import { quickstartHtml } from "@/components/GeneratedHelpHtml";

export const metadata: Metadata = {
  title: "SayRel | 快速入门指南",
  description: "快速指南，开始使用 SayRel。",
};

export default function QuickstartPage() {
  return <TypelessHelpPage html={quickstartHtml} />;
}
