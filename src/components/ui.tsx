import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Binary,
  BookOpen,
  Brain,
  ChevronDown,
  Code2,
  Coffee,
  Compass,
  Database,
  Globe2,
  GraduationCap,
  Headset,
  Layers,
  Landmark,
  Monitor,
  Moon,
  Sparkles,
  Sun,
  Target,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../utils/cn";
import { useTheme } from "../theme";
import { useLang } from "../i18n";

export const iconMap: Record<string, LucideIcon> = {
  monitor: Monitor,
  code: Code2,
  award: Award,
  sparkles: Sparkles,
  target: Target,
  layers: Layers,
  landmark: Landmark,
  graduation: GraduationCap,
  terminal: Terminal,
  coffee: Coffee,
  binary: Binary,
  globe: Globe2,
  database: Database,
  brain: Brain,
  book: BookOpen,
  compass: Compass,
  headset: Headset,
};

export function openApply() {
  window.dispatchEvent(new Event("daksh:apply"));
}

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    // Safety net: content must never remain hidden if observation is skipped.
    const safety = window.setTimeout(() => setVisible(true), 2200);
    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  center = true,
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  center?: boolean;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        center ? "items-center text-center" : "items-start md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", center && "flex flex-col items-center")}>
        <span className="eyebrow">
          <span className="h-px w-5 bg-orange-500" aria-hidden />
          {eyebrow}
        </span>
        <h2 className="mt-3 text-[1.7rem] leading-[1.15] font-bold sm:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[15px]">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Parangat home">
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={cn("font-display text-[15px] font-extrabold tracking-[0.06em] uppercase", light ? "text-white" : "text-slate-900 dark:text-white")}>
            Parangat
          </span>
          <span className={cn("mt-1 hidden text-[8px] font-bold tracking-[0.13em] whitespace-nowrap uppercase sm:block", light ? "text-slate-400" : "text-slate-500 dark:text-slate-400")}>
            Computer Institute
          </span>
          <span className={cn("mt-0.5 text-[7px] font-bold tracking-[0.08em] whitespace-nowrap uppercase sm:hidden", light ? "text-slate-400" : "text-slate-500 dark:text-slate-400")}>
            Computer Institute
          </span>
        </span>
      )}
    </Link>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { dark, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className={cn(
        "group relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-600 transition-all duration-300 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-orange-400/50 dark:hover:text-orange-400",
        className,
      )}
    >
      <Sun className={cn("absolute h-[18px] w-[18px] transition-all duration-500", dark ? "translate-y-6 rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100")} />
      <Moon className={cn("absolute h-[18px] w-[18px] transition-all duration-500", dark ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0")} />
    </button>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  crumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-800 pt-14 pb-16 text-white sm:pt-20 sm:pb-20">
      <div className="absolute inset-0 bg-grid opacity-[0.16]" aria-hidden />
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" aria-hidden />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-orange-400">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span className="text-slate-200">{crumb}</span>
        </nav>
        <div className="animate-pop max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-orange-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-3xl leading-[1.12] font-bold text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">{text}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Tag({ children, tone = "orange" }: { children: ReactNode; tone?: "orange" | "emerald" | "violet" | "blue" }) {
  const tones = {
    orange: "bg-orange-50 text-orange-700 border-orange-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
    blue: "bg-sky-50 text-sky-700 border-sky-200",
  };
  return (
    <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[9.5px] font-extrabold tracking-[0.09em] uppercase", tones[tone], "dark:border-white/10 dark:bg-white/5 dark:text-slate-300")}>
      {children}
    </span>
  );
}

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={cn("card overflow-hidden", isOpen && "border-orange-200 shadow-sm dark:border-orange-400/30")}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-[13.5px] font-semibold text-slate-800 dark:text-slate-100">{item.q}</span>
              <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 dark:border-white/15 dark:text-slate-400", isOpen && "rotate-180 border-orange-300 bg-orange-500 text-white dark:border-orange-400 dark:bg-orange-500")}>
                <ChevronDown className="h-3.5 w-3.5" />
              </span>
            </button>
            <div className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CTABand() {
  const { t } = useLang();
  return (
    <section className="container-x pb-16 sm:pb-20">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl bg-navy-800 px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-12">
          <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
          <div className="absolute top-1/2 -right-10 h-64 w-64 -translate-y-1/2 rounded-full bg-orange-500/25 blur-3xl" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-[10px] font-extrabold tracking-[0.18em] text-orange-300 uppercase">{t("cta.eyebrow")}</span>
              <h2 className="mt-2 text-2xl leading-tight font-bold text-white sm:text-[2rem]">{t("cta.title")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{t("cta.text")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/courses" className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20">
                {t("common.explore")}
              </Link>
              <button type="button" onClick={openApply} className="btn-primary">
                {t("common.applyAdmission")} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <span className="mt-7 flex items-center gap-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Admissions open · limited seats for the 2026 batch
          </span>
        </div>
      </Reveal>
    </section>
  );
}

export function StatRow({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-4 sm:grid-cols-4", className)}>
      {[
        ["1,200+", "Students trained"],
        ["12+", "Career programs"],
        ["08", "Years of teaching"],
        ["96%", "Learner satisfaction"],
      ].map(([value, label]) => (
        <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
          <div className="font-display text-xl font-extrabold text-navy-800 dark:text-white">{value}</div>
          <div className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function CloseButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:rotate-90 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
    >
      <X className="h-4 w-4" />
    </button>
  );
}

export function ArrowLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn("link-arrow", className)}>
      {children} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function ExternalArrow() {
  return <ArrowUpRight className="h-3.5 w-3.5" />;
}
