import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Work } from "@/lib/works/types";

type WorkCardProps = {
  work: Work;
};

export function WorkCard({ work }: WorkCardProps): JSX.Element {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-surface shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <Link
        href={`/works/${work.id}`}
        className="relative block aspect-square bg-slate-100"
        aria-label={`${work.title} 상세 보기`}
      >
        <Image
          src={work.coverImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-primary/12 px-2.5 py-1 text-xs font-semibold text-primary">
              {work.statusLabel}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              {work.playTimeLabel}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              {work.genreLabel}
            </span>
          </div>
          <h2 className="mt-3 text-lg font-semibold text-ink">{work.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {work.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-2">
          <Link
            href={`/works/${work.id}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-4 text-sm font-semibold text-ink transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            작품 보기
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          {work.playUrl !== null ? (
            <a
              href={work.playUrl}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold text-white transition hover:bg-ink/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              바로 플레이
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center justify-center rounded-md bg-slate-200 px-4 text-sm font-semibold text-slate-500">
              업로드 예정
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
