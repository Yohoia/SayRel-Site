import type { Metadata } from "next";
import TypelessHelpPage from "@/components/TypelessHelpPage";
import { releaseNotesHtml } from "@/components/GeneratedHelpHtml";

export const metadata: Metadata = {
  title: "SayRel macOS 应用发布说明",
  description: "SayRel macOS 应用的主要版本更新。",
};

export default function ReleaseNotesPage() {
  return <TypelessHelpPage html={releaseNotesHtml} />;
}
