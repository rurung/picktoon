export type WorkStatus = "uploaded" | "coming-soon";

export type Work = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  coverImage: string;
  screenshots: string[];
  status: WorkStatus;
  playUrl: string | null;
  statusLabel: string;
  playTimeLabel: string;
  moodLabel: string;
  genreLabel: string;
  tags: string[];
  features: string[];
  howToPlay: string[];
};
