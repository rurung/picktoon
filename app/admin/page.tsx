import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { AdminWorks } from "@/components/admin/AdminWorks";

export default function AdminPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-ink sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex min-h-16 items-center justify-between border-b border-slate-200">
          <Link
            href="/"
            className="relative block h-10 w-[139px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="PickToon Lab 홈"
          >
            <Image
              src="/brand/logo.png"
              alt="PickToon"
              fill
              sizes="139px"
              className="object-contain"
              priority
            />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-ink transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            홈으로
          </Link>
        </header>
        <section className="py-8">
          <AdminWorks />
        </section>
      </div>
    </main>
  );
}
