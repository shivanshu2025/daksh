import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowDownUp,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  MonitorPlay,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { courses } from "../data";
import { cn } from "../utils/cn";
import { CourseCard } from "../components/CourseCard";
import { CTABand, openApply, Reveal, SectionHead } from "../components/ui";

const categories = ["All", "Diplomas", "Programming", "Government", "Advanced"] as const;
type Category = (typeof categories)[number];

const sorts = [
  { key: "recommended", label: "Recommended" },
  { key: "shortest", label: "Shortest first" },
  { key: "affordable", label: "Lowest fee" },
  { key: "modules", label: "Most modules" },
] as const;
type Sort = (typeof sorts)[number]["key"];

const goals = [
  { key: "basics", label: "I’m new to computers", icon: MonitorPlay, slug: "dca", note: "Start with fundamentals" },
  { key: "government", label: "I need a certificate", icon: GraduationCap, slug: "ccc", note: "Government-exam aligned" },
  { key: "code", label: "I want to learn coding", icon: Code2, slug: "python-programming", note: "Logic-first programming" },
  { key: "web", label: "I want to build websites", icon: Layers, slug: "web-development", note: "Project-based web skills" },
  { key: "ai", label: "I’m curious about AI", icon: Sparkles, slug: "artificial-intelligence", note: "Modern AI foundations" },
] as const;

const paths = [
  {
    title: "Complete beginner track",
    tag: "Most popular",
    icon: MonitorPlay,
    tone: "bg-sky-500",
    text: "For learners starting from zero who want everyday digital confidence and a recognised certificate.",
    steps: ["DCA — 6 months", "CCC certification practice", "ADCA for advanced office skills"],
    slug: "dca",
    total: "6–12 months",
  },
  {
    title: "Software development track",
    tag: "Career focused",
    icon: Code2,
    tone: "bg-orange-500",
    text: "Build programming logic in Python, extend it with Java or C++, then apply it to the web.",
    steps: ["Python fundamentals", "Java or C/C++", "Web development project"],
    slug: "python-programming",
    total: "9–12 months",
  },
  {
    title: "Future skills track",
    tag: "New",
    icon: Sparkles,
    tone: "bg-violet-500",
    text: "For learners with basic computer confidence who want to work with modern AI and data tooling.",
    steps: ["Python basics", "Artificial Intelligence", "Portfolio capstone"],
    slug: "artificial-intelligence",
    total: "6–8 months",
  },
];

const perks = [
  { icon: Clock3, title: "Flexible batches", text: "Morning, evening & weekend slots." },
  { icon: UserCheck, title: "Small batches", text: "Mentor attention for every learner." },
  { icon: GraduationCap, title: "Certification", text: "Institute + government-aligned tracks." },
  { icon: Wallet, title: "Instalment options", text: "Simple fee plans, no application fee." },
];

const feeValue = (fee: string) => Number(fee.replace(/[^\d]/g, "")) || 0;
const monthValue = (duration: string) => Number(duration.replace(/[^\d]/g, "")) || 0;

export default function Courses() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("category");
  const [category, setCategory] = useState<Category>(initial && categories.includes(initial as Category) ? (initial as Category) : "All");
  const [query, setQuery] = useState("");
  const [beginnerOnly, setBeginnerOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("recommended");
  const [goal, setGoal] = useState<(typeof goals)[number]["key"]>("basics");

  useEffect(() => {
    const next = params.get("category");
    setCategory(next && categories.includes(next as Category) ? (next as Category) : "All");
  }, [params]);

  const counts = useMemo(
    () =>
      categories.reduce<Record<string, number>>((acc, cat) => {
        acc[cat] = cat === "All" ? courses.length : courses.filter((c) => c.category === cat).length;
        return acc;
      }, {}),
    [],
  );

  const filtered = useMemo(() => {
    const list = courses.filter((course) => {
      const matchesCategory = category === "All" || course.category === category;
      const haystack = `${course.title} ${course.short} ${course.category} ${course.description} ${course.modules.join(" ")}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const beginner = /basic|open to all|10th/i.test(course.eligibility);
      return matchesCategory && matchesQuery && (!beginnerOnly || beginner);
    });
    const sorted = [...list];
    if (sort === "shortest") sorted.sort((a, b) => monthValue(a.duration) - monthValue(b.duration));
    if (sort === "affordable") sorted.sort((a, b) => feeValue(a.fee) - feeValue(b.fee));
    if (sort === "modules") sorted.sort((a, b) => b.modules.length - a.modules.length);
    return sorted;
  }, [category, query, beginnerOnly, sort]);

  const selectedGoal = goals.find((g) => g.key === goal) ?? goals[0];
  const recommended = courses.find((c) => c.slug === selectedGoal.slug) ?? courses[0];
  const filtersActive = query !== "" || category !== "All" || beginnerOnly || sort !== "recommended";

  const pickCategory = (cat: Category) => {
    setCategory(cat);
    const next = new URLSearchParams(params);
    if (cat === "All") next.delete("category");
    else next.set("category", cat);
    setParams(next, { replace: true });
  };

  const reset = () => {
    setQuery("");
    setBeginnerOnly(false);
    setSort("recommended");
    pickCategory("All");
  };

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-800 pt-10 pb-12 text-white sm:pt-14 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" aria-hidden />
        <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span aria-hidden>/</span>
            <span className="text-slate-200">Courses</span>
          </nav>
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="animate-pop">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-orange-300 uppercase">
                <Sparkles className="h-3 w-3" /> Academic catalogue · 2026
              </span>
              <h1 className="mt-5 font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Courses that build <span className="text-orange-400">real capability.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Practical, mentor-led computer education for every stage of your journey — from your first click to your first application.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                  className="btn-primary"
                >
                  Browse courses <ArrowRight className="h-4 w-4" />
                </button>
                <button type="button" onClick={openApply} className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20">
                  Apply for admission
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-[10.5px] font-bold text-slate-300">
                {["12+ programs", "Weekday & weekend batches", "Recognised certification"].map((b) => (
                  <span key={b} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-orange-400" /> {b}</span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur">
              <p className="flex items-center gap-1.5 text-[9.5px] font-extrabold tracking-[0.14em] text-orange-300 uppercase">
                <Compass className="h-3.5 w-3.5" /> Not sure where to start?
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-200">Tell us your goal and we’ll point you to a course — no forms needed.</p>
              <div className="mt-3 grid gap-1.5">
                {goals.slice(0, 3).map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setGoal(key);
                      document.getElementById("finder")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="group flex w-full items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-left text-[10.5px] font-bold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-orange-400/40 hover:bg-white/10"
                  >
                    <span className="flex items-center gap-1.5"><Icon className="h-3.5 w-3.5 text-orange-400" /> {label}</span>
                    <ArrowRight className="h-3 w-3 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5">
                <div className="flex -space-x-2">
                  {["RP", "AS", "SM"].map((n, i) => (
                    <span key={n} className={cn("grid h-5 w-5 place-items-center rounded-full border-2 border-navy-800 text-[6.5px] font-extrabold text-white", ["bg-sky-500", "bg-orange-500", "bg-emerald-500"][i])}>{n}</span>
                  ))}
                </div>
                <p className="text-[9px] font-semibold text-slate-400">1,200+ learners have chosen a path here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finder */}
      <section id="finder" className="scroll-mt-24 border-b border-slate-200/70 bg-white py-10 sm:py-12 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Course finder</span>
                <h2 className="mt-2 font-display text-xl font-bold sm:text-2xl">What do you want to achieve?</h2>
              </div>
              <p className="text-[10.5px] font-semibold text-slate-400">One click · instant recommendation</p>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
            <Reveal>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Learning goals">
                {goals.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={goal === key}
                    onClick={() => setGoal(key)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold transition-all duration-300",
                      goal === key
                        ? "border-navy-800 bg-navy-800 text-white shadow-sm dark:border-orange-500 dark:bg-orange-500"
                        : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-orange-400",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </button>
                ))}
              </div>

              <div key={goal} className="animate-fade-in mt-4 grid gap-3 rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 sm:grid-cols-[1fr_auto] sm:items-center dark:border-white/10 dark:bg-white/5">
                <div>
                  <p className="flex items-center gap-1.5 text-[9.5px] font-extrabold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> Recommended starting point · {selectedGoal.note}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold">{recommended.title}</h3>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{recommended.description}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1"><Clock3 className="h-3 w-3 text-orange-500" /> {recommended.duration}</span>
                    <span className="flex items-center gap-1"><Layers className="h-3 w-3 text-orange-500" /> {recommended.modules.length} modules</span>
                    <span className="flex items-center gap-1"><Wallet className="h-3 w-3 text-orange-500" /> {recommended.fee}</span>
                  </div>
                </div>
                <div className="flex gap-2 sm:flex-col">
                  <Link to={`/courses/${recommended.slug}`} className="btn-navy flex-1 px-3.5 py-2.5 text-[11px] sm:flex-none">
                    Course details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button type="button" onClick={openApply} className="btn-primary flex-1 px-3.5 py-2.5 text-[11px] sm:flex-none">
                    Apply now
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                <h3 className="flex items-center gap-1.5 font-display text-[13px] font-bold"><Users className="h-4 w-4 text-orange-500" /> What every course includes</h3>
                <ul className="mt-2.5 space-y-2">
                  {["Supervised computer-lab practice", "Mentor feedback on your work", "Completion certificate", "Fee instalment options"].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" /> {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 rounded-lg bg-[#f7f9fc] p-2.5 text-[9.5px] leading-relaxed text-slate-500 dark:bg-white/5 dark:text-slate-400">
                  Not sure about eligibility? <Link to="/contact" className="font-extrabold text-orange-600 dark:text-orange-400">Talk to a counsellor →</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="scroll-mt-24 bg-[#f7f9fc] py-10 sm:py-14 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="All programs"
              title="Find the course that fits"
              text="Filter by category, search by skill, or sort by what matters to you."
            />
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-white/10 dark:bg-navy-900">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search courses, skills or certifications…"
                    aria-label="Search courses"
                    className="ip pl-10 pr-9"
                  />
                  {query && (
                    <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-2.5 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-slate-200 text-slate-500 hover:bg-slate-300 dark:bg-white/15 dark:text-slate-300">
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 dark:border-white/15">
                    <ArrowDownUp className="h-3.5 w-3.5 text-slate-400" />
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value as Sort)}
                      aria-label="Sort courses"
                      className="cursor-pointer bg-transparent pr-1 text-[11px] font-extrabold text-slate-700 outline-none dark:text-slate-200 [&>option]:bg-white [&>option]:text-slate-800"
                    >
                      {sorts.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                    </select>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={beginnerOnly}
                    onClick={() => setBeginnerOnly((b) => !b)}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-600 transition-colors hover:border-orange-300 dark:border-white/15 dark:text-slate-300"
                  >
                    <span className={cn("relative h-4 w-7 rounded-full transition-colors duration-300", beginnerOnly ? "bg-orange-500" : "bg-slate-300 dark:bg-white/20")}>
                      <span className={cn("absolute top-0.5 left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform duration-300", beginnerOnly && "translate-x-3")} />
                    </span>
                    Beginner friendly
                  </button>
                  {filtersActive && (
                    <button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-extrabold text-slate-600 transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300">
                      <SlidersHorizontal className="h-3 w-3" /> Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-white/10">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => pickCategory(cat)}
                    aria-pressed={category === cat}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold transition-all duration-300",
                      category === cat
                        ? "border-navy-800 bg-navy-800 text-white dark:border-orange-500 dark:bg-orange-500"
                        : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-orange-400",
                    )}
                  >
                    {cat}
                    <span className={cn("rounded-full px-1.5 py-px text-[9px] font-extrabold", category === cat ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400")}>{counts[cat]}</span>
                  </button>
                ))}
                <span className="ml-auto text-[10.5px] font-semibold text-slate-400">
                  Showing <span className="font-extrabold text-slate-700 dark:text-slate-200">{filtered.length}</span> of {courses.length}
                </span>
              </div>
            </div>
          </Reveal>

          <div key={`${category}-${beginnerOnly}-${sort}-${query}`} className="animate-fade-in mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, i) => (
              <Reveal key={course.slug} delay={Math.min(i, 6) * 45} className="h-full">
                <CourseCard course={course} compact />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-white/15 dark:bg-white/5">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-orange-50 text-orange-500 dark:bg-orange-500/10">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">No courses match that search</h3>
              <p className="mx-auto mt-1 max-w-sm text-[12px] text-slate-500 dark:text-slate-400">Try a different keyword or clear your filters to see the full catalogue.</p>
              <button type="button" onClick={reset} className="btn-navy mt-4 px-4 py-2.5 text-[11.5px]">Clear filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Learning paths */}
      <section className="border-y border-slate-200/70 bg-white py-11 sm:py-14 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x">
          <Reveal>
            <SectionHead eyebrow="Guided routes" title="Not one course, but a path" text="Stack courses in the right order and build towards a clear outcome." />
          </Reveal>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {paths.map(({ title, tag, icon: Icon, tone, text, steps, slug, total }, i) => (
              <Reveal key={title} delay={i * 70} className="h-full">
                <div className="card card-hover group relative flex h-full flex-col overflow-hidden p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className={cn("grid h-10 w-10 place-items-center rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:-rotate-6", tone)}>
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="rounded border border-slate-200 px-1.5 py-0.5 text-[8px] font-extrabold tracking-wider text-slate-500 uppercase dark:border-white/15 dark:text-slate-400">{tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-bold">{title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{text}</p>
                  <ol className="mt-3.5 space-y-2 border-l border-dashed border-slate-200 pl-3 dark:border-white/15">
                    {steps.map((step, s) => (
                      <li key={step} className="relative text-[11px] font-bold text-slate-600 dark:text-slate-300">
                        <span className="absolute top-1.5 -left-[17px] h-2 w-2 rounded-full border-2 border-white bg-orange-500 dark:border-navy-900" />
                        <span className="mr-1 text-[9px] font-extrabold text-slate-400">{String(s + 1).padStart(2, "0")}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                    <span className="flex items-center gap-1 text-[9.5px] font-bold text-slate-400"><Clock3 className="h-3 w-3 text-orange-500" /> {total} total</span>
                    <Link to={`/courses/${slug}`} className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-slate-700 transition-all hover:gap-2 hover:text-orange-600 dark:text-slate-200 dark:hover:text-orange-400">
                      Start here <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-[#f7f9fc] py-9 dark:bg-navy-800">
        <div className="container-x grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 50}>
              <div className="group flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-orange-300 dark:border-white/10 dark:bg-white/5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-orange-500/10 dark:text-orange-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11.5px] font-extrabold text-slate-800 dark:text-white">{title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Counselling CTA */}
      <section className="bg-white py-12 sm:py-14 dark:bg-navy-900">
        <div className="container-x grid items-center gap-6 rounded-2xl border border-slate-200 bg-[#f7f9fc] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] dark:border-white/10 dark:bg-white/5">
          <Reveal>
            <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Need direction?</span>
            <h2 className="mt-2 font-display text-[1.6rem] leading-tight font-bold sm:text-[1.9rem]">Let’s pick the right course together.</h2>
            <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Share your goal and current comfort with computers. Our counsellor will recommend a course, batch timing and fee plan — with no obligation.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
              {["Free counselling", "Batch compatibility check", "Fee plan options"].map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
                  <Target className="h-3 w-3 text-orange-500" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-navy-800">
              <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Speak to admissions</p>
              <a href="tel:+919512259200" className="mt-1 block font-display text-lg font-extrabold text-navy-800 dark:text-white">+91 95122 59200</a>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">Mon–Sat · 9:00 AM to 7:00 PM</p>
              <div className="mt-3 grid gap-2">
                <button type="button" onClick={openApply} className="btn-primary w-full py-2.5 text-[11.5px]">
                  Get free counselling <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link to="/contact" className="btn-ghost w-full py-2.5 text-[11.5px]">Visit the campus</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTABand />
    </>
  );
}
