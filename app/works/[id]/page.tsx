import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { getWorkById, getWorkIds } from "@/lib/works";

type WorkPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams(): WorkPageProps["params"][] {
  return getWorkIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: WorkPageProps): Metadata {
  const work = getWorkById(params.id);

  if (work === undefined) {
    return {
      title: "작품을 찾을 수 없습니다"
    };
  }

  return {
    title: `${work.title} | PickToon Lab`,
    description: work.description,
    openGraph: {
      title: work.title,
      description: work.description,
      images: [work.coverImage]
    }
  };
}

export default function WorkPage({ params }: WorkPageProps): JSX.Element {
  const work = getWorkById(params.id);

  if (work === undefined) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg text-ink">
      <section className="px-4 pb-10 pt-4 sm:px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-md px-1 text-sm font-semibold text-slate-600 transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span className="relative h-6 w-6 overflow-hidden rounded-md">
              <Image
                src="/brand/icon.png"
                alt=""
                fill
                sizes="24px"
                className="object-contain"
              />
            </span>
            홈으로
          </Link>
          <div className="mt-4 grid gap-8 md:grid-cols-[minmax(0,420px)_1fr] md:items-end">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-slate-100 shadow-xl">
              <Image
                src={work.coverImage}
                alt={`${work.title} 커버`}
                fill
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="pb-1">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-primary/12 px-3 py-1.5 text-xs font-semibold text-primary">
                  {work.statusLabel}
                </span>
                <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                  플레이 {work.playTimeLabel}
                </span>
                <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                  {work.moodLabel}
                </span>
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">
                {work.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
                {work.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                {work.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {work.playUrl !== null ? (
                  <a
                    href={work.playUrl}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ink/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    게임 URL로 이동
                  </a>
                ) : (
                  <span className="inline-flex min-h-12 items-center justify-center rounded-md bg-slate-200 px-5 text-sm font-semibold text-slate-500">
                    업로드 URL 준비 중
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">플랫폼 역할</p>
            <p className="mt-2 text-base font-semibold text-ink">
              게임 소개와 링크 제공
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">플레이 방식</p>
            <p className="mt-2 text-base font-semibold text-ink">
              업로드된 웹게임 URL로 이동
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">운영 방식</p>
            <p className="mt-2 text-base font-semibold text-ink">
              게임 본체는 외부에서 실행
            </p>
          </div>
        </div>
      </section>
      <section className="px-4 py-10 sm:px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm font-semibold text-primary">About</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">
              게임 소개
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              {work.description}
            </p>
            <div className="mt-8">
              <p className="text-sm font-semibold text-slate-500">특징</p>
              <ul className="mt-3 grid gap-3">
                {work.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-500">플레이 안내</p>
            <ol className="mt-4 grid gap-3">
              {work.howToPlay.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-6">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/12 text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}
