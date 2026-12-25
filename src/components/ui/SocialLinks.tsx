/**
 * Social profile links with brand icons.
 *
 * Brand marks come from simple-icons (CC0). LinkedIn and email use Lucide
 * because simple-icons no longer ships the LinkedIn mark.
 */
import { Linkedin, Mail } from "lucide-react";
import {
  siDevdotto,
  siDiscord,
  siGithub,
  siInstagram,
  siPinterest,
  siReddit,
  siTelegram,
  siTiktok,
  siX,
  siYoutube,
} from "simple-icons";
import { activeSocials, type Social, type SocialKey } from "@/data";

const BRAND_PATHS: Partial<Record<SocialKey, string>> = {
  github: siGithub.path,
  x: siX.path,
  youtube: siYoutube.path,
  devto: siDevdotto.path,
  discord: siDiscord.path,
  pinterest: siPinterest.path,
  reddit: siReddit.path,
  instagram: siInstagram.path,
  tiktok: siTiktok.path,
  telegram: siTelegram.path,
};

export function SocialIcon({ name, size = 18 }: { name: SocialKey; size?: number }) {
  if (name === "linkedin") return <Linkedin size={size} strokeWidth={1.75} aria-hidden />;
  if (name === "email") return <Mail size={size} strokeWidth={1.75} aria-hidden />;
  const d = BRAND_PATHS[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

function linkProps(s: Social) {
  const external = !s.href.startsWith("mailto:");
  return external ? { target: "_blank", rel: "me noopener noreferrer" } : {};
}

/** Row of 44 px icon buttons. `tone="dark"` for use on the ink background. */
export function SocialIconRow({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const colors =
    tone === "dark"
      ? "text-paper/50 hover:text-paper focus-visible:ring-paper"
      : "text-mute hover:text-clay focus-visible:ring-ink";

  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`} aria-label="Social profiles">
      {activeSocials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            {...linkProps(s)}
            aria-label={`${s.label}: ${s.handle}`}
            title={`${s.label} · ${s.handle}`}
            className={`inline-flex h-11 w-11 items-center justify-center transition-[color,transform]
                        duration-120 hover:-translate-y-px focus-visible:outline-none
                        focus-visible:ring-2 ${colors}`}
          >
            <SocialIcon name={s.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Vertical list with icon, platform and handle (contact sidebar). */
export function SocialList() {
  return (
    <ul className="divide-y divide-line">
      {activeSocials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            {...linkProps(s)}
            className="group flex min-h-[48px] items-center gap-3 text-sm text-mute
                       transition-colors duration-120 hover:text-ink
                       focus-visible:outline-none focus-visible:text-ink"
          >
            <span className="text-ink transition-colors duration-120 group-hover:text-clay">
              <SocialIcon name={s.key} size={16} />
            </span>
            <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-wider">
              {s.label}
            </span>
            <span className="truncate underline-offset-4 group-hover:underline">{s.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
