"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-[#37352F]">
      <div className="w-full max-w-[420px] text-center">
        <p className="text-[72px] font-bold leading-none tracking-tight text-[#E3E2E0] tabular-nums">
          404
        </p>

        <h1 className="mt-4 text-[22px] font-semibold leading-7 tracking-[-0.01em]">
          This page doesn’t exist
        </h1>
        <p className="mt-2 text-sm text-[#787774]">
          The link may be broken, or the page may have been moved or deleted.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[#E3E2E0] bg-white px-3 text-sm text-[#37352F] transition-colors hover:bg-[rgba(55,53,47,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2383E2]/50"
          >
            <ArrowLeft size={15} />
            Go back
          </button>

          <Link
            href="/"
            className="inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-[#2383E2] px-3 text-sm font-medium text-white transition-colors hover:bg-[#0077D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2383E2]/50 focus-visible:ring-offset-2"
          >
            <Home size={15} />
            Go to home
          </Link>
        </div>
      </div>
    </main>
  );
}