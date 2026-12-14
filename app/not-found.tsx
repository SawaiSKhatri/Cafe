import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F6F1E7] px-6 py-24 text-center text-[#211B17]">
      <p className="font-mono text-xs tracking-[0.35em] text-[#A67540] uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl font-normal sm:text-7xl">
        Steeped a little <span className="italic text-[#A67540]">too far.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-[#5E5045]">
        The page you are looking for isn&apos;t on our bar today. Head back to
        the main room or explore our current menu.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#16110E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
        >
          <span>Return Home</span>
          <ArrowUpRight size={14} />
        </Link>
        <Link
          href="/menu"
          className="inline-flex items-center rounded-full border border-[#211B17]/25 px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#211B17] uppercase transition-colors hover:border-[#211B17]"
        >
          View Menu
        </Link>
      </div>
    </main>
  );
}
