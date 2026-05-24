"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useState } from "react";

export function Header(): JSX.Element {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <header className="flex min-h-16 items-center justify-between border-b border-slate-200">
        <a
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
        </a>
        <div className="flex items-center gap-2">
          <a
            href="/admin"
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-ink transition hover:border-primary hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            관리
          </a>
          <button
            type="button"
            onClick={() => setIsLoginOpen(true)}
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-ink px-4 text-sm font-semibold text-white transition hover:bg-ink/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            로그인
          </button>
        </div>
      </header>
      {isLoginOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
        >
          <div className="w-full max-w-md rounded-lg border border-primary/70 bg-white p-6 shadow-[0_24px_80px_rgba(244,114,182,0.28)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-primary">
                  PickToon
                </p>
                <h2 id="login-title" className="mt-2 text-2xl font-semibold">
                  로그인
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsLoginOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="로그인 창 닫기"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              PickToon은 별도 아이디/비밀번호 없이 소셜 계정으로만 로그인할
              예정입니다. 작품 등록과 관리는 연결된 계정으로 진행됩니다.
            </p>
            <div className="mt-6 grid gap-3">
              <button
                type="button"
                className="min-h-12 rounded-md border border-transparent bg-[#FEE500] px-4 text-sm font-semibold text-[#191919] transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                카카오로 계속하기
              </button>
              <button
                type="button"
                className="min-h-12 rounded-md border border-slate-300 bg-[#03C75A] px-4 text-sm font-semibold text-white transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                네이버로 계속하기
              </button>
              <button
                type="button"
                className="min-h-12 rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                Google로 계속하기
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
