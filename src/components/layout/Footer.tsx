import { SocialIconRow } from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div
        className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-6 py-10
                   sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center"
      >
        {/* Brand */}
        <p className="font-display text-base font-semibold text-ink">
          Keith Tugume
        </p>

        {/* Socials — centred on desktop */}
        <nav aria-label="Footer navigation" className="lg:flex lg:justify-center">
          <SocialIconRow className="-ml-3 lg:ml-0 lg:justify-center" />
        </nav>

        {/* Copyright */}
        <p className="font-mono text-[11px] text-mute lg:text-right">
          © {new Date().getFullYear()} · Kampala, Uganda 🇺🇬
        </p>
      </div>
    </footer>
  );
}
