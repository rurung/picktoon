import { z } from "zod";
import type { Work } from "./types";

const ADMIN_WORKS_STORAGE_KEY = "picktoon:admin-works";

export const adminWorkInputSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요."),
  subtitle: z.string().min(1, "한 줄 소개를 입력해주세요."),
  summary: z.string().min(1, "목록 설명을 입력해주세요."),
  description: z.string().min(1, "상세 소개를 입력해주세요."),
  coverImage: z.string().min(1, "커버 이미지 경로를 입력해주세요."),
  playUrl: z.string().url("올바른 URL을 입력해주세요.").or(z.literal("")),
  playTimeLabel: z.string().min(1, "플레이 시간을 입력해주세요."),
  moodLabel: z.string().min(1, "분위기를 입력해주세요."),
  genreLabel: z.string().min(1, "장르를 입력해주세요."),
  tags: z.string().min(1, "태그를 입력해주세요.")
});

export type AdminWorkInput = z.infer<typeof adminWorkInputSchema>;

export function readAdminWorks(): Work[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rawWorks = window.localStorage.getItem(ADMIN_WORKS_STORAGE_KEY);

  if (rawWorks === null) {
    return [];
  }

  const parsedWorks = z.array(adminStoredWorkSchema).safeParse(
    JSON.parse(rawWorks)
  );

  return parsedWorks.success ? parsedWorks.data : [];
}

export function writeAdminWorks(works: Work[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(ADMIN_WORKS_STORAGE_KEY, JSON.stringify(works));
}

export function createAdminWork(input: AdminWorkInput): Work {
  const id = createWorkId(input.title);
  const tags = input.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  return {
    id,
    title: input.title,
    subtitle: input.subtitle,
    summary: input.summary,
    description: input.description,
    coverImage: input.coverImage,
    screenshots: [input.coverImage],
    status: "uploaded",
    playUrl: input.playUrl.length > 0 ? input.playUrl : null,
    statusLabel: "등록됨",
    playTimeLabel: input.playTimeLabel,
    moodLabel: input.moodLabel,
    genreLabel: input.genreLabel,
    tags,
    features: ["관리 화면에서 등록한 작품입니다."],
    howToPlay: ["작품 URL이 등록되면 외부 웹게임으로 이동합니다."]
  };
}

const adminStoredWorkSchema: z.ZodType<Work> = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  description: z.string(),
  coverImage: z.string(),
  screenshots: z.array(z.string()),
  status: z.enum(["uploaded", "coming-soon"]),
  playUrl: z.string().nullable(),
  statusLabel: z.string(),
  playTimeLabel: z.string(),
  moodLabel: z.string(),
  genreLabel: z.string(),
  tags: z.array(z.string()),
  features: z.array(z.string()),
  howToPlay: z.array(z.string())
});

function createWorkId(title: string): string {
  const slug = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${slug || "work"}-${Date.now()}`;
}
