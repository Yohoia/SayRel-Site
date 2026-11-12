import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import UseCasesContent from "@/components/UseCasesContent";

export const metadata: Metadata = {
  title: "使用场景 | SayRel",
  description: "查看 SayRel 在邮件、会议、文档、中英沟通等场景中的用法。",
};

export default function UseCasesPage() {
  return (
    <>
      <PageHero page="useCases" />
      <UseCasesContent />
    </>
  );
}
