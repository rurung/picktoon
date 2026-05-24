import { Header } from "@/components/layout/Header";
import { WorkCard } from "@/components/works/WorkCard";
import { getWorks } from "@/lib/works";

export default function HomePage(): JSX.Element {
  const works = getWorks();

  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-ink sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Header />
        <section className="grid gap-8 py-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">
              웹에서 바로 즐기는 감정형 스토리 플랫폼
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal text-ink sm:text-5xl">
              당신의 선택으로
              <br />
              이어지는 이야기
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              웹과 모바일에서 간편하게 즐기는 스토리 플랫폼. <br />
              PickToon은 감정형 웹게임을 소개하고, 각 작품의 플레이 URL로 바로
              연결합니다.
            </p>
          </div>
          <div className="grid gap-3 border-y border-slate-200 py-5 sm:grid-cols-3 md:border-y-0 md:border-l md:py-0 md:pl-8">
            <div>
              <p className="text-sm font-semibold text-slate-500">간단 등록</p>
              <p className="mt-2 text-base font-semibold text-ink">
                소개와 링크만
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">외부 실행</p>
              <p className="mt-2 text-base font-semibold text-ink">
                게임 URL로 이동
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">목록 중심</p>
              <p className="mt-2 text-base font-semibold text-ink">작품 발견</p>
            </div>
          </div>
        </section>
        <section className="pb-12">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">Works</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">
                소개 중인 웹게임
              </h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
