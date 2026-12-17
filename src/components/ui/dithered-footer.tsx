"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

export type FooterLink = { label: string; href: string; icon?: string };
export type FooterColumn = { title: string; links: FooterLink[] };
export type FooterSocial = { label: string; href: string; icon: ReactNode };

export type DitheredFooterProps = {
  brand?: string;
  /** Optional custom logo element rendered on the left side instead of plain brand text. */
  logo?: ReactNode;
  /** Where the wordmark / logo links to. */
  brandHref?: string;
  tagline?: string;
  newsletterLabel?: string;
  newsletterPlaceholder?: string;
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  legal?: FooterLink[];
  copyright?: string;
  /** Link to your real status page, shown with a green dot. Off unless you pass one. */
  status?: FooterLink | null;
  /** Colour of the dot field. It is the footer's only colour, so it carries the brand. */
  accent?: string;
  /** Called with the email address. Resolve to show the success message. */
  onSubscribe?: (email: string) => void | Promise<void>;
};

const DITHER =
  "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27360%27%20height%3D%27240%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270.04%27%20stop-color%3D%27%23000%27%2F%3E%3Cstop%20offset%3D%270.96%27%20stop-color%3D%27%23fff%27%2F%3E%3C%2FlinearGradient%3E%3Cfilter%20id%3D%27f%27%20x%3D%270%27%20y%3D%270%27%20width%3D%27100%25%27%20height%3D%27100%25%27%20color-interpolation-filters%3D%27sRGB%27%3E%3CfeTurbulence%20type%3D%27fractalNoise%27%20baseFrequency%3D%270.45%27%20numOctaves%3D%272%27%20seed%3D%277%27%20stitchTiles%3D%27stitch%27%20result%3D%27n%27%2F%3E%3CfeColorMatrix%20in%3D%27n%27%20type%3D%27matrix%27%20values%3D%271%200%200%200%200%201%200%200%200%200%201%200%200%200%200%200%200%200%200%201%27%20result%3D%27ng%27%2F%3E%3CfeComposite%20in%3D%27SourceGraphic%27%20in2%3D%27ng%27%20operator%3D%27arithmetic%27%20k2%3D%270.5%27%20k3%3D%270.5%27%20result%3D%27s%27%2F%3E%3CfeComponentTransfer%20in%3D%27s%27%20result%3D%27t%27%3E%3CfeFuncR%20type%3D%27discrete%27%20tableValues%3D%270%201%27%2F%3E%3C%2FfeComponentTransfer%3E%3CfeColorMatrix%20in%3D%27t%27%20type%3D%27matrix%27%20values%3D%270%200%200%200%201%200%200%200%200%200.5%200%200%200%200%200%201%200%200%200%200%27%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Crect%20width%3D%27100%25%27%20height%3D%27100%25%27%20fill%3D%27url%28%23g%29%27%20filter%3D%27url%28%23f%29%27%2F%3E%3C%2Fsvg%3E')";

const GRID = "radial-gradient(circle, #000 0.9px, transparent 1.3px)";

const STYLES = `
.df-field { position: absolute; inset: 0; }
.df-field.df-lit {
  -webkit-mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
  mask-image: radial-gradient(circle 190px at var(--df-x, 50%) var(--df-y, 50%), #000 35%, rgb(0 0 0 / .22) 100%);
}
.df-dots {
  position: absolute; top: 0; bottom: 0; left: 0;
  width: calc(100% + 360px);
  background: var(--df-accent);
  -webkit-mask-image: ${GRID}, ${DITHER};
  mask-image: ${GRID}, ${DITHER};
  -webkit-mask-size: 4px 4px, 360px 240px;
  mask-size: 4px 4px, 360px 240px;
  -webkit-mask-repeat: repeat, repeat-x;
  mask-repeat: repeat, repeat-x;
  -webkit-mask-position: 0 0, left bottom;
  mask-position: 0 0, left bottom;
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
@media (prefers-reduced-motion: no-preference) {
  .df-dots { animation: df-drift 40s linear infinite; }
  @supports (animation-timeline: view()) {
    .df-band { view-timeline: --df-band; }
    .df-mark { animation: df-rise linear both; animation-timeline: --df-band; animation-range: entry 20% entry 100%; }
  }
}
@keyframes df-drift { to { translate: -360px 0; } }
@keyframes df-rise { from { translate: 0 30%; } }
`;

const toLinks = (labels: string[]): FooterLink[] =>
  labels.map((label) => ({
    label,
    href: "/" + label.toLowerCase().replace(/\s+/g, "-"),
  }));

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--df-accent)]";
const coarse =
  "[@media(pointer:coarse)]:inline-flex [@media(pointer:coarse)]:min-h-11 [@media(pointer:coarse)]:items-center";

function FooterNavLink({
  href,
  className,
  ariaLabel,
  children,
}: {
  href: string;
  className: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  const isExternal = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export default function DitheredFooter({
  brand = "water zone.",
  logo,
  brandHref = "/",
  tagline = "Water Zone – Your Partner in Pure Water & Smart Water Treatment Solutions.",
  newsletterLabel = "Water Purity Newsletter",
  newsletterPlaceholder = "Enter mail address",
  columns = [],
  socials = [],
  legal = toLinks(["Contact"]),
  copyright = "© 2021 Water Zone. All Rights Reserved.",
  status = null,
  accent = "#02318d",
  onSubscribe,
}: DitheredFooterProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const field = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      await onSubscribe?.(email);
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !field.current) return;
    const el = field.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--df-x", `${x}px`);
      el.style.setProperty("--df-y", `${y}px`);
      el.classList.add("df-lit");
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    field.current?.classList.remove("df-lit");
  };

  const toTop = () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });

  return (
    <footer
      className="overflow-hidden border-t border-slate-200 bg-white text-[#0f172a]"
      style={{ "--df-accent": accent } as CSSProperties}
    >
      <style>{STYLES}</style>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-6 gap-y-10 px-4 pb-10 pt-10 sm:grid-cols-3 sm:pb-12 sm:pt-12 md:grid-cols-[minmax(0,1.55fr)_repeat(3,minmax(0,1fr))] md:gap-y-12 md:px-6 md:pb-14 md:pt-14 lg:gap-x-10 lg:px-10">
        <div className="sm:col-span-3 md:col-span-1">
          <FooterNavLink
            href={brandHref}
            ariaLabel={brand}
            className={`inline-flex items-center rounded-xl text-base font-semibold tracking-tight ${focusRing}`}
          >
            {logo ?? brand}
          </FooterNavLink>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
            {tagline}
          </p>

          <form className="mt-6 max-w-md sm:mt-7" onSubmit={submit}>
            <label
              htmlFor="df-email"
              className="block text-xs font-bold uppercase tracking-[0.1em] text-[#02318d]"
            >
              {newsletterLabel}
            </label>
            <div className="mt-2.5 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
              <input
                id="df-email"
                type="email"
                required
                placeholder={newsletterPlaceholder}
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState("idle");
                }}
                className="h-11 w-full min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-colors focus:border-[#02318d] focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-[#02318d]/30"
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className={`wz-btn-primary h-11 w-full shrink-0 px-5 text-sm sm:w-auto ${focusRing}`}
              >
                <span>{state === "sending" ? "Subscribing…" : "Subscribe"}</span>
                <span className="material-symbols-outlined wz-ic-15" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
            <p role="status" className="mt-2 min-h-5 text-xs font-medium text-slate-600">
              {state === "done" && "Thanks! You are subscribed to Water Zone updates."}
              {state === "error" && "That didn't go through. Please try again."}
            </p>
          </form>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="min-w-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#02318d]">
                {col.title}
              </p>
              <span
                className="mt-2 block h-0.5 w-6 rounded-full bg-[#e59855]"
                aria-hidden="true"
              />
            </div>
            <ul className="mt-4 space-y-2.5 [@media(pointer:coarse)]:space-y-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <FooterNavLink
                    href={l.href}
                    className={`group inline-flex max-w-full items-center gap-2 break-words rounded-sm text-sm font-medium text-slate-600 transition-all hover:translate-x-0.5 hover:text-[#02318d] ${focusRing} ${coarse}`}
                  >
                    {l.icon && (
                      <span
                        className="material-symbols-outlined wz-ic-15 shrink-0 text-[#02318d]/70 transition-colors group-hover:text-[#e59855]"
                        aria-hidden="true"
                      >
                        {l.icon}
                      </span>
                    )}
                    <span className="break-words">{l.label}</span>
                  </FooterNavLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Stochastic dither dot band with pure white cutout wordmark */}
      <div
        aria-hidden="true"
        className="df-band relative h-32 overflow-hidden bg-white sm:h-48 md:h-56"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div ref={field} className="df-field">
          <div className="df-dots" />
        </div>
        <p className="df-mark pointer-events-none absolute -bottom-[0.05em] left-3 select-none whitespace-nowrap text-[clamp(2.5rem,14.5vw,13rem)] font-bold leading-[0.8] tracking-[-0.06em] text-white sm:left-6 lg:left-10">
          {brand}
        </p>
      </div>

      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-4 px-4 py-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between md:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-medium text-slate-700">{copyright}</p>
            {legal.map((l) => (
              <FooterNavLink
                key={l.label}
                href={l.href}
                className={`rounded-sm transition-colors hover:text-[#02318d] ${focusRing} ${coarse}`}
              >
                {l.label}
              </FooterNavLink>
            ))}
            {status && (
              <FooterNavLink
                href={status.href}
                className={`inline-flex items-center gap-2 rounded-sm font-medium text-[#02318d] transition-colors hover:text-[#e59855] ${focusRing} ${coarse}`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {status.label}
              </FooterNavLink>
            )}
          </div>
          <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-1">
              {socials.map((s) => (
                <FooterNavLink
                  key={s.label}
                  href={s.href}
                  ariaLabel={s.label}
                  className={`grid h-9 w-9 place-items-center rounded-md text-slate-600 transition-colors hover:bg-[#02318d]/8 hover:text-[#02318d] ${focusRing} [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:w-11`}
                >
                  {s.icon}
                </FooterNavLink>
              ))}
            </div>
            <div className="flex items-center">
              <span className="mx-2 hidden h-4 w-px bg-slate-300 sm:inline-block" aria-hidden="true" />
              <button
                type="button"
                onClick={toTop}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-1 font-medium text-slate-700 transition-colors hover:text-[#02318d] ${focusRing} ${coarse}`}
              >
                Back to top
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 19V5m-6 6 6-6 6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { DitheredFooter };
