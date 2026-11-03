import { Github, Star } from "lucide-react";
import { links } from "@/app/free-mcp-poc/site";
import { fetchGitHubRepoStars, formatStarCount } from "@/lib/github-repo";

export async function StarRepoButton() {
  const stars = await fetchGitHubRepoStars();

  return (
    <a
      href={links.github}
      className="cm-btn-line gap-2"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        stars != null
          ? `Star our GitHub repo, ${stars.toLocaleString()} stars`
          : "Star our GitHub repo"
      }
    >
      <Github size={18} aria-hidden="true" />
      Star our GitHub repo
      {stars != null ? (
        <span className="inline-flex items-center gap-1 tabular-nums">
          <span className="text-[var(--cm-muted)]">·</span>
          <Star size={14} className="fill-current" aria-hidden="true" />
          {formatStarCount(stars)}
        </span>
      ) : null}
    </a>
  );
}
