"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  adminWorkInputSchema,
  createAdminWork,
  readAdminWorks,
  writeAdminWorks,
  type AdminWorkInput
} from "@/lib/works/adminStorage";
import type { Work } from "@/lib/works/types";

const initialInput: AdminWorkInput = {
  title: "",
  subtitle: "",
  summary: "",
  description: "",
  coverImage: "/works/duduclub/cover.png",
  playUrl: "",
  playTimeLabel: "5분",
  moodLabel: "감성",
  genreLabel: "스토리",
  tags: "웹게임, 스토리"
};

export function AdminWorks(): JSX.Element {
  const [input, setInput] = useState<AdminWorkInput>(initialInput);
  const [works, setWorks] = useState<Work[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [editingWorkId, setEditingWorkId] = useState<string | null>(null);

  useEffect(() => {
    setWorks(readAdminWorks());
  }, []);

  const updateInput = (key: keyof AdminWorkInput, value: string): void => {
    setInput((current) => ({
      ...current,
      [key]: value
    }));
  };

  const saveWork = (): void => {
    const parsedInput = adminWorkInputSchema.safeParse(input);

    if (!parsedInput.success) {
      setError(parsedInput.error.issues[0]?.message ?? "입력값을 확인해주세요.");
      return;
    }

    const work = createAdminWork(parsedInput.data);
    const nextWorks =
      editingWorkId === null
        ? [work, ...works]
        : works.map((currentWork) =>
            currentWork.id === editingWorkId
              ? {
                  ...work,
                  id: editingWorkId
                }
              : currentWork
          );

    writeAdminWorks(nextWorks);
    setWorks(nextWorks);
    setInput(initialInput);
    setError(null);
    setEditingWorkId(null);
  };

  const editWork = (work: Work): void => {
    setEditingWorkId(work.id);
    setInput({
      title: work.title,
      subtitle: work.subtitle,
      summary: work.summary,
      description: work.description,
      coverImage: work.coverImage,
      playUrl: work.playUrl ?? "",
      playTimeLabel: work.playTimeLabel,
      moodLabel: work.moodLabel,
      genreLabel: work.genreLabel,
      tags: work.tags.join(", ")
    });
    setError(null);
  };

  const cancelEdit = (): void => {
    setEditingWorkId(null);
    setInput(initialInput);
    setError(null);
  };

  const deleteWork = (workId: string): void => {
    const shouldDelete = window.confirm("이 작품을 삭제할까요?");

    if (!shouldDelete) {
      return;
    }

    const nextWorks = works.filter((work) => work.id !== workId);
    writeAdminWorks(nextWorks);
    setWorks(nextWorks);

    if (editingWorkId === workId) {
      cancelEdit();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <p className="text-sm font-semibold text-primary">Admin</p>
          <h1 className="mt-2 text-3xl font-semibold text-ink">작품 등록</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            지금은 로컬 확인용 관리 화면입니다. 저장한 작품은 이 브라우저에만
            남고, 나중에 Supabase works 테이블로 옮길 예정입니다.
          </p>
        </div>
        <div className="grid gap-5 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="제목"
              value={input.title}
              onChange={(value) => updateInput("title", value)}
            />
            <TextField
              label="한 줄 소개"
              value={input.subtitle}
              onChange={(value) => updateInput("subtitle", value)}
            />
          </div>
          <TextField
            label="목록 설명"
            value={input.summary}
            onChange={(value) => updateInput("summary", value)}
          />
          <TextArea
            label="상세 소개"
            value={input.description}
            onChange={(value) => updateInput("description", value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="커버 이미지 경로"
              value={input.coverImage}
              onChange={(value) => updateInput("coverImage", value)}
            />
            <TextField
              label="게임 URL"
              value={input.playUrl}
              onChange={(value) => updateInput("playUrl", value)}
              placeholder="https://..."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="플레이 시간"
              value={input.playTimeLabel}
              onChange={(value) => updateInput("playTimeLabel", value)}
            />
            <TextField
              label="분위기"
              value={input.moodLabel}
              onChange={(value) => updateInput("moodLabel", value)}
            />
            <TextField
              label="장르"
              value={input.genreLabel}
              onChange={(value) => updateInput("genreLabel", value)}
            />
          </div>
          <TextField
            label="태그"
            value={input.tags}
            onChange={(value) => updateInput("tags", value)}
          />
          {error !== null ? (
            <p className="rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">
              {error}
            </p>
          ) : null}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={saveWork}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-5 text-sm font-semibold text-white transition hover:bg-ink/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              {editingWorkId === null ? "작품 등록" : "수정 저장"}
            </button>
            {editingWorkId !== null ? (
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 text-sm font-semibold text-ink transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                수정 취소
              </button>
            ) : null}
          </div>
        </div>
      </section>
      <aside className="h-fit rounded-lg border border-primary/40 bg-white p-5 shadow-[0_18px_50px_rgba(244,114,182,0.12)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">등록 목록</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">
              로컬 저장 작품
            </h2>
          </div>
          <span className="rounded-md bg-primary/12 px-2.5 py-1 text-xs font-semibold text-primary">
            {works.length}개
          </span>
        </div>
        <div className="mt-5 grid gap-3">
          {works.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              아직 등록된 작품이 없습니다.
            </p>
          ) : (
            works.map((work) => (
              <AdminWorkItem
                key={work.id}
                work={work}
                isEditing={work.id === editingWorkId}
                onEdit={() => editWork(work)}
                onDelete={() => deleteWork(work.id)}
              />
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

function TextField({
  label,
  value,
  onChange,
  placeholder
}: FieldProps): JSX.Element {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}

function TextArea({ label, value, onChange }: FieldProps): JSX.Element {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-3 text-sm leading-6 text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}

function AdminWorkItem({
  work,
  isEditing,
  onEdit,
  onDelete
}: {
  work: Work;
  isEditing: boolean;
  onEdit: () => void;
  onDelete: () => void;
}): JSX.Element {
  return (
    <div
      className={`grid grid-cols-[72px_1fr] gap-3 rounded-lg border bg-white p-3 shadow-sm ${
        isEditing ? "border-primary" : "border-slate-200"
      }`}
    >
      <div className="relative aspect-square overflow-hidden rounded-md bg-slate-100">
        <Image
          src={work.coverImage}
          alt=""
          fill
          sizes="72px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">{work.title}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">
          {work.summary}
        </p>
        <p className="mt-2 text-xs font-semibold text-primary">
          {work.playUrl ?? "URL 미등록"}
        </p>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-8 items-center justify-center rounded-md border border-slate-300 px-3 text-xs font-semibold text-ink transition hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            수정
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex min-h-8 items-center justify-center rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-600 transition hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            삭제
          </button>
        </div>
      </div>
    </div>
  );
}
