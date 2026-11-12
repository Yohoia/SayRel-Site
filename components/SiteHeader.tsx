import Link from "next/link";
import Image from "next/image";
import { Lockup } from "./Logo";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-[1211] bg-white px-5 md:px-20">
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between py-5">
        <Link href="/" aria-label="SayRel" className="text-dock">
          <Lockup className="h-[36px] w-[164px]" />
        </Link>
        <a
          href="https://github.com/Yohoia/SayRel"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-lg transition-opacity hover:opacity-60"
        >
          <Image src="/brand-icons/github.svg" alt="" width={20} height={20} aria-hidden />
        </a>
      </div>
    </header>
  );
}
