import type { Metadata } from "next";
import TypelessHelpPage from "@/components/TypelessHelpPage";
import { installationAndSetupHtml } from "@/components/GeneratedHelpHtml";

export const metadata: Metadata = {
  title: "SayRel 安装设置指南",
  description: "了解如何在 Mac 上安装并设置 SayRel。",
};

export default function InstallationAndSetupPage() {
  return <TypelessHelpPage html={installationAndSetupHtml} />;
}
