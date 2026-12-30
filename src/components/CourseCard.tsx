import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock3, Layers3, Wallet } from "lucide-react";
import type { Course } from "../data";
import { cn } from "../utils/cn";
import { iconMap, openApply } from "./ui";

const accentMap = {
  blue: { tile: "bg-sky-50 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300", line: "bg-sky-500", glow: "group-hover:shadow-sky-500/10" },
  orange: { tile: "bg-orange-50 text-orange-600 dark:bg-orange-400/10 dark:text-orange-300", line: "bg-orange-500", glow: "group-hover:shadow-orange-500/10" },
  emerald: { tile: "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300", line: "bg-emerald-500", glow: "group-hover:shadow-emerald-500/10" },
  violet: { tile: "bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300", line: "bg-violet-500", glow: "group-hover:shadow-violet-500/10" },
} as const;

const tagTone: Record<string, string> = {
  Popular: "bg-orange-500 text-white",
  "Career-ready": "bg-orange-500 text-white",
  "Exam prep": "bg-sky-500 text-white",
  Certified: "bg-emerald-500 text-white",
  "New batch": "bg-violet-500 text-white",
  Trending: "bg-navy-800 text-white",
};

export function CourseCard({ course, compact = false }: { course: Course; compact?: boolean }) {
  const Icon = iconMap[course.icon] ?? ArrowRight;
  const accent = accentMap[course.accent];
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden p-5">
      <span className={cn("absolute top-0 left-5 h-[3px] w-0 rounded-b transition-all duration-500 group-hover:w-16", accent.line)} />
      <div className="flex items-start justify-between gap-3">
        <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105", accent.tile)}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div className="flex flex-col items-end gap-1">
          {course.tag && (
            <span className={cn("rounded px-2 py-1 text-[8.5px] font-extrabold tracking-[0.1em] uppercase", tagTone[course.tag] ?? "bg-slate-800 text-white")}>
              {course.tag}
            </span>
          )}
          <span className="text-[9px] font-extrabold tracking-[0.13em] text-slate-400 uppercase">{course.category}</span>
        </div>
      </div>

      <h3 className="mt-4 font-display text-[17px] leading-tight font-bold transition-colors group-hover:text-orange-600 dark:group-hover:text-orange-400">
        {course.short}
      </h3>
      <p className={cn("mt-2 flex-1 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400", compact ? "line-clamp-2" : "line-clamp-3")}>
        {course.description}
      </p>

      <dl className={cn("mt-3.5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#f7f9fc] p-2 dark:bg-white/5", compact && "hidden sm:grid")}>
        {[
          { icon: Clock3, label: "Duration", value: course.duration },
          { icon: Layers3, label: "Modules", value: `${course.modules.length}` },
          { icon: Wallet, label: "Fee", value: course.fee },
        ].map(({ icon: I, label, value }) => (
          <div key={label} className="min-w-0 text-center">
            <dt className="flex items-center justify-center gap-1 text-[8px] font-bold tracking-wide text-slate-400 uppercase">
              <I className="h-2.5 w-2.5" /> {label}
            </dt>
            <dd className="mt-0.5 truncate text-[10.5px] font-extrabold text-slate-700 dark:text-slate-200">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-white/10">
        <Link
          to={`/courses/${course.slug}`}
          className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-slate-700 transition-all hover:gap-2.5 hover:text-orange-600 dark:text-slate-200 dark:hover:text-orange-400"
        >
          View Course <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={openApply}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-extrabold text-orange-600 transition-colors hover:bg-orange-50 hover:text-orange-700 dark:text-orange-400 dark:hover:bg-orange-500/10"
        >
          Apply Now <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </article>
  );
}
