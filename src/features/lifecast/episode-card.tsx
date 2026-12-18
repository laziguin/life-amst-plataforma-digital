import { Play } from "lucide-react";
import type { Episode, Guest } from "@/modules/lifecast/types";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export function EpisodeCard({ episode, guests }: { episode: Episode; guests: Guest[] }) {
  const episodeGuests = guests.filter((g) => episode.guestIds.includes(g.id));
  const primaryLink = episode.links[0];

  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-6">
      <p className="font-mono text-xs text-fg-subtle">
        T{episode.seasonNumber} · EP{String(episode.number).padStart(2, "0")} ·{" "}
        <time dateTime={episode.publishedAt}>{dateFormatter.format(new Date(episode.publishedAt))}</time>
        {episode.durationMinutes && <> · {episode.durationMinutes} min</>}
      </p>
      <h3 className="mt-3 text-lg leading-snug font-semibold text-balance">{episode.title}</h3>
      {episodeGuests.length > 0 && (
        <p className="mt-1 text-sm text-brand-soft">Com {episodeGuests.map((g) => g.name).join(", ")}</p>
      )}
      <p className="mt-3 line-clamp-3 text-sm text-pretty text-fg-muted">{episode.description}</p>
      {episode.youtubeId && (
        <div className="mt-5 aspect-video overflow-hidden rounded-md border border-line">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.youtubeId}`}
            title={`Vídeo: ${episode.title}`}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        </div>
      )}
      {!episode.youtubeId && episode.audioUrl && (
        <audio controls preload="none" src={episode.audioUrl} className="mt-5 w-full">
          Seu navegador não reproduz áudio.
        </audio>
      )}
      {primaryLink && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
          {episode.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-brand"
            >
              <Play aria-hidden className="size-3.5" /> {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
