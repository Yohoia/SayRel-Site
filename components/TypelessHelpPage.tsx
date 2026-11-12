"use client";

type Props = {
  html: string;
};

export default function TypelessHelpPage({ html }: Props) {
  return (
    <div className="mx-auto w-full max-w-[1088px] px-5 py-12">
      <div
        className="help-page-content [&_a]:text-ink [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-line [&_blockquote]:pl-5 [&_h1]:text-[48px] [&_h1]:font-medium [&_h1]:leading-[56px] [&_h2]:mt-16 [&_h2]:mb-4 [&_h2]:text-[30px] [&_h2]:font-bold [&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-[24px] [&_h3]:font-bold [&_iframe]:aspect-video [&_iframe]:w-full [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_li]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-5 [&_p]:text-[16px] [&_p]:leading-[25px] [&_p]:text-ink/70 [&_ul]:list-disc [&_ul]:pl-6 [&_video]:my-6 [&_video]:w-full [&_video]:rounded-2xl"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
