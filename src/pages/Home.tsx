import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  GraduationCap,
  Headset,
  Laptop2,
  MapPin,
  MonitorPlay,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";
import { aboutImage, courses, faqs, gallery, heroImage, programs, steps, techSkills, whyChoose } from "../data";
import { cn } from "../utils/cn";
import { Accordion, ArrowLink, CTABand, iconMap, openApply, Reveal, SectionHead, Tag } from "../components/ui";
import { CourseCard } from "../components/CourseCard";
import { useLang } from "../i18n";

const categoryFilters = ["All", "Diplomas", "Programming", "Government", "Advanced"] as const;

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <Programs />
      <PopularCourses />
      <AboutPreview />
      <TechCurriculum />
      <Values />
      <Journey />
      <GalleryPreview />
      <FAQPreview />
      <CTABand />
    </>
  );
}

function Hero() {
  const { t } = useLang();
  const quick = [
    { slug: "dca", label: "DCA" },
    { slug: "adca", label: "ADCA" },
    { slug: "ccc", label: "CCC" },
    { slug: "python-programming", label: "Python" },
    { slug: "nielit-o-level", label: "O Level" },
  ];
  const stats = [
    { v: t("hero.stat1Value"), l: t("hero.stat1Label") },
    { v: t("hero.stat2Value"), l: t("hero.stat2Label") },
    { v: t("hero.stat3Value"), l: t("hero.stat3Label") },
    { v: t("hero.stat4Value"), l: t("hero.stat4Label") },
  ];
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f7f9fc] dark:border-white/10 dark:bg-navy-900">
      <div
        className="absolute inset-y-0 right-0 hidden w-1/2 bg-grid opacity-30 [mask-image:linear-gradient(to_left,black,transparent)] sm:block dark:opacity-[0.09]"
        aria-hidden
      />
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-orange-300/25 blur-3xl dark:bg-orange-500/10" aria-hidden />
      <div className="absolute right-1/4 -bottom-32 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl dark:bg-sky-500/10" aria-hidden />

      <div className="container-x relative py-10 sm:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
          <div className="animate-pop min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-orange-700 uppercase shadow-sm dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-500" />
              </span>
              {t("hero.badge")}
            </span>

            <h1 className="mt-5 font-display text-[2.05rem] leading-[1.07] font-extrabold tracking-[-0.04em] text-navy-800 sm:text-[2.6rem] xl:text-[3rem] dark:text-white">
              {t("hero.titlePre")}
              {t("hero.titlePre") ? " " : ""}
              <span className="text-orange-600 underline decoration-orange-400/80 decoration-[0.08em] underline-offset-[0.2em] dark:text-orange-400">
                {t("hero.titleHighlight")}
              </span>
              {t("hero.titlePost")}
            </h1>

            <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-slate-500 sm:text-[15px] dark:text-slate-400">{t("hero.text")}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/courses" className="btn-navy group">
                {t("common.explore")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button type="button" onClick={openApply} className="btn-primary group">
                {t("common.applyAdmission")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] text-slate-400 uppercase">
                <Sparkles className="h-3 w-3 text-orange-500" /> {t("hero.ticker")}
              </span>
              {quick.map((c) => (
                <Link
                  key={c.slug}
                  to={`/courses/${c.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-extrabold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-600 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-orange-400/50 dark:hover:text-orange-400"
                >
                  {c.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {["RP", "AK", "SM", "JD"].map((n, i) => (
                  <span
                    key={n}
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full border-2 border-white text-[8px] font-extrabold text-white dark:border-navy-900",
                      ["bg-sky-500", "bg-orange-500", "bg-emerald-500", "bg-violet-500"][i],
                    )}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <p className="text-[10.5px] leading-snug font-semibold text-slate-500 dark:text-slate-400">
                <span className="font-extrabold text-slate-800 dark:text-white">1,200+ {t("hero.learners")}</span>
                <span className="ml-1.5 inline-flex items-center gap-0.5 text-orange-500">★★★★★</span>
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] min-w-0 pb-6 lg:pb-8">
            <div
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-orange-100 via-white to-sky-100 opacity-80 dark:from-orange-500/10 dark:via-transparent dark:to-sky-500/10"
              aria-hidden
            />
            <div className="absolute -top-4 -right-2 hidden h-24 w-24 rounded-full border-2 border-dashed border-orange-300/70 animate-floaty-slow sm:block dark:border-orange-400/30" aria-hidden />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_40px_70px_-35px_rgba(12,35,64,0.5)] transition-transform duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={heroImage}
                  alt={t("hero.caption")}
                  className="aspect-[4/3.5] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/5 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-[9.5px] font-extrabold text-navy-800 shadow-sm backdrop-blur">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  {t("hero.caption")}
                </span>
                <span className="absolute top-3 right-3 rounded bg-navy-900/60 px-2 py-1 text-[8.5px] font-extrabold tracking-wider text-white uppercase backdrop-blur">
                  Campus
                </span>
                <div className="absolute right-3 bottom-3 left-3">
                  <span className="text-[8.5px] font-bold tracking-widest text-white/70 uppercase">{t("hero.at")} Parangat</span>
                  <p className="font-display text-[13px] leading-tight font-bold text-white sm:text-sm">{t("hero.handsOn")}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-slate-100 px-1 py-2.5 text-center dark:divide-white/10">
                {[t("hero.fact1"), t("hero.fact2"), t("hero.fact3")].map((fact) => (
                  <span key={fact} className="truncate px-1 text-[9.5px] font-extrabold text-slate-600 dark:text-slate-300">
                    {fact}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="absolute top-[26%] -left-1 animate-floaty rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-xl backdrop-blur sm:-left-6 dark:border-white/10 dark:bg-navy-800/95"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                  <MonitorPlay className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold text-slate-800 dark:text-white">Python Classes</p>
                  <p className="text-[8.5px] font-semibold text-slate-400">DCA · CCC · O Level</p>
                </div>
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[8px] font-bold text-emerald-600 dark:text-emerald-400">
                <span className="h-1 w-1 rounded-full bg-emerald-500" /> New batches open
              </div>
            </div>

            <div className="absolute -right-1 -bottom-1 flex animate-floaty-slow items-center gap-2 rounded-xl bg-navy-800 p-2 pr-3 text-white shadow-xl sm:-right-5 sm:-bottom-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-500">
                <Headset className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[9.5px] font-extrabold">Learn with mentor guidance</p>
                <p className="text-[8px] text-slate-400">1-on-1 doubt support</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-sm sm:mt-10 sm:grid-cols-4 dark:border-white/10 dark:bg-white/10">
          {stats.map((s, i) => (
            <div
              key={s.l}
              className={cn(
                "group bg-white px-4 py-4 text-center transition-colors duration-300 hover:bg-orange-50/70 dark:bg-navy-800 dark:hover:bg-white/[0.04]",
                i >= 2 && "border-t border-slate-200 sm:border-t-0 dark:border-white/10",
              )}
            >
              <p className="font-display text-[1.6rem] leading-none font-extrabold text-navy-800 transition-colors duration-300 group-hover:text-orange-600 sm:text-2xl dark:text-white dark:group-hover:text-orange-400">
                {s.v}
              </p>
              <p className="mt-1.5 text-[9px] font-bold tracking-[0.09em] text-slate-500 uppercase sm:text-[10px] dark:text-slate-400">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureStrip() {
  const { t } = useLang();
  const items = [
    { icon: Laptop2, title: t("strip.1"), text: t("strip.1d") },
    { icon: MonitorPlay, title: t("strip.2"), text: t("strip.2d") },
    { icon: Code2, title: t("strip.3"), text: t("strip.3d") },
    { icon: GraduationCap, title: t("strip.4"), text: t("strip.4d") },
  ];
  return (
    <div className="relative z-10 border-b border-slate-200 bg-white dark:border-white/10 dark:bg-navy-800">
      <div className="container-x grid grid-cols-2 divide-x divide-slate-100 md:grid-cols-4 dark:divide-white/10">
        {items.map(({ icon: Icon, title, text }, i) => (
          <div
            key={title}
            className={cn(
              "group flex items-center gap-2.5 px-2 py-4 transition-colors hover:bg-orange-50/50 sm:gap-3 sm:px-5 dark:hover:bg-white/[0.04]",
              i >= 2 && "border-t border-slate-100 md:border-t-0 dark:border-white/10",
            )}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-navy-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-orange-200 group-hover:bg-orange-500 group-hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-slate-800 sm:text-xs dark:text-slate-100">{title}</p>
              <p className="mt-0.5 hidden truncate text-[10px] text-slate-400 sm:block">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Programs() {
  const { t } = useLang();
  const links: Record<string, string> = {
    "Professional Diplotmas": "/courses",
    "Professional Diplomas": "/courses?category=Diplomas",
    "Programming & Development": "/courses?category=Programming",
    "Government Computer Courses": "/courses?category=Government",
    "AI & Emerging Technology": "/courses?category=Advanced",
    "Competition Preparation": "/courses",
  };
  const tones = [
    "bg-sky-50 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300",
    "bg-orange-50 text-orange-600 dark:bg-orange-400/10 dark:text-orange-300",
    "bg-slate-100 text-navy-700 dark:bg-white/10 dark:text-slate-200",
    "bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300",
    "bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300",
  ];
  return (
    <section className="border-b border-slate-200/70 bg-[#f7f9fc] py-14 sm:py-20 dark:border-white/10 dark:bg-navy-900">
      <div className="container-x">
        <Reveal>
          <SectionHead
            eyebrow={t("programs.eyebrow")}
            title={t("programs.title")}
            text={t("programs.text")}
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon] ?? BookOpen;
            return (
              <Reveal key={program.title} delay={i * 70}>
                <Link
                  to={links[program.title] ?? "/courses"}
                  className="card card-hover group flex h-full flex-col p-5"
                >
                  <div className="flex items-start justify-between">
                    <span className={cn("grid h-10 w-10 place-items-center rounded-lg border border-slate-100 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 dark:border-white/10", tones[i % tones.length])}>
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    {program.tag && <Tag tone={program.tag === "New" ? "violet" : program.tag === "Certified" ? "emerald" : "orange"}>{program.tag}</Tag>}
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold">{program.title}</h3>
                  <p className="mt-2 flex-1 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">{program.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-slate-700 transition-all group-hover:gap-2.5 group-hover:text-orange-600 dark:text-slate-200 dark:group-hover:text-orange-400">
                    {t("common.explorePrograms")} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={350}>
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-800 p-5 text-white shadow-lg">
              <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
              <div className="absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-orange-500/20 blur-2xl transition-all duration-500 group-hover:bg-orange-500/30" aria-hidden />
              <div className="relative">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/10 text-orange-400">
                  <Sparkles className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-white">Not sure where to start?</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-300">
                  Our counsellors will help you pick the right path based on your goals, schedule and current skill level.
                </p>
              </div>
              <Link to="/courses" className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-[11.5px] font-extrabold text-white transition-all hover:gap-3 hover:bg-orange-600">
                Explore all programs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PopularCourses() {
  const { t } = useLang();
  const [filter, setFilter] = useState<(typeof categoryFilters)[number]>("All");
  const filtered = filter === "All" ? courses.slice(0, 8) : courses.filter((c) => c.category === filter);
  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20 dark:border-white/10 dark:bg-navy-800">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow={t("courses.eyebrow")} title={t("courses.title")} text={t("courses.text")} />
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-7 flex flex-wrap justify-center gap-2 pb-1" role="tablist" aria-label="Filter courses">
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-1.5 text-[11px] font-extrabold transition-all duration-300",
                  filter === cat
                    ? "border-navy-800 bg-navy-800 text-white shadow-sm dark:border-orange-500 dark:bg-orange-500"
                    : "border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-orange-400",
                )}
              >
                {t(`filter.${cat.toLowerCase()}`)}
              </button>
            ))}
          </div>
        </Reveal>
        <div key={filter} className="animate-fade-in mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-8 rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm font-semibold text-slate-500">New courses are coming soon in this track.</p>
        )}
        <div className="mt-8 text-center">
          <Link to="/courses" className="btn-ghost group">
            {t("common.viewAll")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-[#f7f9fc] to-white py-14 sm:py-20 dark:border-white/10 dark:from-navy-900 dark:to-navy-800">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="relative">
          <div className="absolute -top-4 -left-4 h-24 w-24 rounded-xl border-2 border-dashed border-orange-300/60 dark:border-orange-400/25" aria-hidden />
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_25px_50px_-30px_rgba(12,35,64,0.5)] dark:border-white/10 dark:bg-white/5">
            <img
              src={aboutImage}
              alt="Mentor guiding students in a Parangat technology class"
              className="aspect-[4/3.15] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <div className="absolute right-4 bottom-4 left-4 rounded-lg border border-white/60 bg-white/90 px-3 py-2.5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-navy-900/90 sm:right-5 sm:bottom-5 sm:left-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10.5px] font-extrabold text-slate-800 dark:text-white">Students engaged in lab learning</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400">Guided practice · Anand campus</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-4 right-3 animate-floaty rounded-xl bg-orange-500 px-3.5 py-2.5 text-white shadow-xl sm:-right-4">
            <p className="font-display text-lg leading-none font-extrabold">96%</p>
            <p className="mt-1 text-[8.5px] font-bold tracking-wide uppercase opacity-90">Learner satisfaction</p>
          </div>
          <div className="absolute bottom-16 -left-3 hidden animate-floaty-slow items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-lg sm:flex dark:border-white/10 dark:bg-navy-800">
            <BadgeCheck className="h-4 w-4 text-emerald-500" />
            <span className="text-[9.5px] font-extrabold text-slate-700 dark:text-slate-200">Recognised certification</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow">
            <span className="h-px w-5 bg-orange-500" /> About our institute
          </span>
          <h2 className="mt-3 text-[1.8rem] leading-[1.15] font-bold sm:text-[2.35rem]">Learning Skills for a Digital Future</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            Parangat Computer Institute is dedicated to delivering practical, structured, and technology-centered computer education. Our courses focus on cultivating immediate digital skills through hands-on laboratory exercises, interactive learning, and comprehensive support.
          </p>
          <ul className="mt-5 space-y-3">
            {[
              { icon: Laptop2, title: t("about.item1"), text: t("about.item1d") },
              { icon: Code2, title: t("about.item2"), text: t("about.item2d") },
              { icon: GraduationCap, title: t("about.item3"), text: t("about.item3d") },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="group flex gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-orange-200 bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-400">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[12.5px] font-extrabold text-slate-800 dark:text-slate-100">{title}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/about" className="btn-navy group">
              {t("about.discover")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button type="button" onClick={openApply} className="link-arrow text-sm">
              {t("about.counsellor")} <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-4 dark:border-white/10">
            {[["1,200+", "Learners"], ["12+", "Programs"], ["08", "Years teaching"]].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-1.5">
                <span className="font-display text-base font-extrabold text-navy-800 dark:text-white">{v}</span>
                <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">{l}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TechCurriculum() {
  const { t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-navy-800 py-14 sm:py-20">
      <div className="absolute inset-0 bg-grid opacity-[0.13]" aria-hidden />
      <div className="absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" aria-hidden />
      <div className="absolute right-0 -bottom-24 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-[10px] font-extrabold tracking-[0.18em] text-orange-300 uppercase">{t("tech.eyebrow")}</span>
            <h2 className="mt-3 text-[1.8rem] leading-tight font-bold text-white sm:text-[2.35rem]">{t("tech.title")}</h2>
            <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-slate-300">{t("tech.text")}</p>
          </div>
        </Reveal>
        <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {techSkills.map((skill, i) => {
            const Icon = iconMap[skill.icon] ?? Code2;
            return (
              <Reveal key={skill.title} delay={i * 60}>
                <div className="group relative h-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.045] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.08]">
                  <span className="absolute top-3 right-4 font-display text-[11px] font-bold text-white/15">0{i + 1}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-400/10 text-sky-300 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3.5 font-display text-sm font-bold text-white">{skill.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">{skill.text}</p>
                  <span className="mt-3 block h-px w-8 bg-orange-400/50 transition-all duration-500 group-hover:w-16" />
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={200}>
          <p className="mt-7 flex items-center gap-2 text-[10.5px] font-bold tracking-widest text-slate-400 uppercase">
            <span className="h-px w-8 bg-orange-400/60" /> Learning today, leading tomorrow
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Values() {
  const { t } = useLang();
  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20 dark:border-white/10 dark:bg-navy-900">
      <div className="container-x">
        <Reveal>
          <SectionHead eyebrow={t("values.eyebrow")} title={t("values.title")} text={t("values.text")} />
        </Reveal>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, i) => {
            const Icon = iconMap[item.icon] ?? CheckCircle2;
            return (
              <Reveal key={item.title} delay={i * 70}>
                <div className="card card-hover group relative h-full overflow-hidden p-5">
                  <span className="absolute top-4 right-4 font-display text-[10px] font-bold text-slate-300 dark:text-white/20">0{i + 1}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-slate-100 bg-slate-50 text-navy-700 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-4 font-display text-[13.5px] leading-snug font-bold">{item.title}</h3>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const { t } = useLang();
  const tones = ["bg-sky-500", "bg-navy-800", "bg-orange-500", "bg-sky-500"];
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-[#f7f9fc] py-14 sm:py-20 dark:border-white/10 dark:bg-navy-800">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent dark:from-white/[0.02]" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <SectionHead eyebrow={t("journey.eyebrow")} title={t("journey.title")} text={t("journey.text")} />
        </Reveal>
        <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-9 right-[12%] left-[12%] hidden border-t-2 border-dashed border-slate-300 lg:block dark:border-white/15" aria-hidden />
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 90} className="relative">
              <div className="card card-hover group h-full p-5">
                <span className={cn("relative z-10 grid h-8 w-8 place-items-center rounded-lg font-display text-[11px] font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-110", tones[i])}>
                  {step.n}
                </span>
                <h3 className="mt-4 font-display text-[13.5px] font-bold">{step.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{step.text}</p>
                {i < steps.length - 1 && (
                  <ChevronRight className="absolute top-7 -right-3 hidden h-4 w-4 text-slate-300 lg:block dark:text-white/20" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <div className="mt-8 text-center">
            <button type="button" onClick={openApply} className="btn-primary group">
              {t("common.apply")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-400">
              <BadgeCheck className="h-3 w-3 text-emerald-500" /> No application fee · Response within one working day
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryPreview() {
  const { t } = useLang();
  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20 dark:border-white/10 dark:bg-navy-900">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <span className="h-px w-5 bg-orange-500" /> {t("gallery.eyebrow")}
              </span>
              <h2 className="mt-3 text-[1.8rem] leading-tight font-bold sm:text-[2.35rem]">{t("gallery.title")}</h2>
            </div>
            <ArrowLink to="/gallery">{t("common.exploreGallery")}</ArrowLink>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            gallery.find((g) => g.id === "workstations") ?? gallery[0],
            gallery.find((g) => g.id === "programming-session") ?? gallery[1],
          ].map((img, i) => (
            <Reveal key={img.title} delay={i * 100}>
              <Link to="/gallery" className="group relative block overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <img src={img.src} alt={img.title} className="aspect-[16/9.5] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent" />
                <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-1 text-[8.5px] font-extrabold tracking-wider text-navy-800 uppercase backdrop-blur">
                  {i === 0 ? "High-tech labs" : "Programming & coding"}
                </span>
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <p className="font-display text-sm leading-snug font-bold text-white sm:text-base">{img.title}</p>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:bg-orange-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQPreview() {
  const { t } = useLang();
  return (
    <section className="border-b border-slate-200/70 bg-white py-14 sm:py-20 dark:border-white/10 dark:bg-navy-900">
      <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-5 bg-orange-500" /> {t("faq.eyebrow")}
          </span>
          <h2 className="mt-3 text-[1.8rem] leading-tight font-bold sm:text-[2.3rem]">{t("faq.title")}</h2>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">{t("faq.text")}</p>
          <div className="mt-6 rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-white">
                <Headset className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11.5px] font-extrabold text-slate-800 dark:text-white">{t("faq.still")}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">We’re happy to help you decide.</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/contact" className="btn-navy px-3.5 py-2 text-[11px]">
                {t("common.contact")}
              </Link>
              <a href="tel:+919512259200" className="btn-ghost px-3.5 py-2 text-[11px]">
                Call now
              </a>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[9.5px] font-semibold text-slate-400">
              <MapPin className="h-3 w-3 text-orange-500" /> Station Road, Anand, Gujarat
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-slate-400">
            <Quote className="h-3.5 w-3.5 text-orange-500" />
            “Our goal is simple — every learner leaves with skills they can use.”
          </div>
        </Reveal>
        <Reveal delay={100}>
          <Accordion items={faqs.slice(0, 5)} defaultOpen={0} />
          <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-orange-600 transition-all hover:gap-2.5 dark:text-orange-400">
            {t("common.viewFaq")} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
