/** Domínio editorial do LifeCast — deliberadamente separado do LMS. */

export type PlatformId = "youtube" | "spotify" | "apple-podcasts" | "deezer" | "outra";

export interface PlatformLink {
  platform: PlatformId;
  label: string;
  url: string;
}

export interface Guest {
  id: string;
  name: string;
  role: string | null;
  bio: string | null;
}

export interface Season {
  number: number;
  title: string | null;
  description: string | null;
}

export interface Episode {
  slug: string;
  seasonNumber: number;
  number: number;
  title: string;
  description: string;
  publishedAt: string; // ISO 8601
  durationMinutes: number | null;
  guestIds: string[];
  /** ID de vídeo do YouTube, quando houver vídeo incorporável. */
  youtubeId: string | null;
  /** Arquivo ou player de áudio, quando houver. */
  audioUrl: string | null;
  links: PlatformLink[];
}

export interface Show {
  name: string;
  tagline: string;
  description: string[];
  platforms: PlatformLink[];
  seasons: Season[];
  episodes: Episode[];
  guests: Guest[];
}
