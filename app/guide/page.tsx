import type { Metadata } from "next";
import GuidePage from "@/components/GuidePage";
import {
  installationAndSetupHtml,
  quickstartHtml,
} from "@/components/GeneratedHelpHtml";

export const metadata: Metadata = {
  title: "SayRel 指南",
  description: "快速入门与 macOS 安装设置指南。",
};

export default function Guide() {
  return (
    <GuidePage
      quickstartHtml={quickstartHtml}
      setupHtml={installationAndSetupHtml}
    />
  );
}
