import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import DownloadsContent from "@/components/DownloadsContent";

export const metadata: Metadata = {
  title: "下载 SayRel for macOS",
  description: "查看 SayRel for macOS 的发布进度、平台适配与安装方式。",
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero page="downloads" />
      <DownloadsContent />
    </>
  );
}
