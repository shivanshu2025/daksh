import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coffee,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import { contact, courses } from "../data";
import { cn } from "../utils/cn";
import { CourseCard } from "../components/CourseCard";
import { Accordion, CTABand, iconMap, openApply, Reveal, SectionHead } from "../components/ui";
import NotFound from "./NotFound";

const tabs = ["Overview", "Curriculum", "Fees & batches", "FAQs"] as const;
type Tab = (typeof tabs)[number];

const timings = [
  { slot: "Morning", time: "8:00 – 10:00 AM", note: "Best for students" },
  { slot: "Afternoon", time: "2:00 – 4:00 PM", note: "Flexible weekday batch" },
  { slot: "Evening", time: "6:00 – 8:00 PM", note: "For working learners" },
];

const feeValue = (fee: string) => Number(fee.replace(/[^\d]/g, "")) || 0;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((c) => c.slug === slug);
  const [tab, setTab] = useState<Tab>("Overview");

  if (!course) return <NotFound />;

  const Icon = iconMap[course.icon] ?? BookOpen;
  const related = courses.filter((c) => c.slug !== course.slug && c.category === course.category).slice(0, 3);
  const fallbackRelated = courses.filter((c) => c.slug !== course.slug).slice(0, 3);
  const suggestions = (related.length ? related : fallbackRelated);

  const fee = feeValue(course.fee);
  const instalments = [Math.round(fee * 0.4), Math.round(fee * 0.3), Math.round(fee * 0.3)];
  const isCoding = /python|java|c\+\+|web|artificial/i.test(course.title);

  const courseFaqs = [
    { q: `Who is eligible for ${course.short}?`, a: `${course.eligibility}. If you are unsure whether your background fits, speak to our counsellor — we often suggest a short bridge module before the main course.` },
    { q: "How long does the course take?", a: `The ${course.title} runs for ${course.duration} in ${course.mode.toLowerCase()}. Each week includes supervised lab practice, so plan for a few hours of practice outside class as well.` },
    { q: "What is included in the course fee?", a: `The ${course.fee} fee includes all lab sessions, practice material and the completion certificate. External examination fees for government certifications, where applicable, are charged separately.` },
    { q: "Can I pay in instalments?", a: `Yes. You can split the fee into three instalments — approximately ${inr(instalments[0])} at admission, then ${inr(instalments[1])} and ${inr(instalments[2])}. The admissions desk will confirm the schedule before you enrol.` },
    { q: "Do I receive a certificate?", a: "Yes. On completing the assignments, attendance and final lab assessment you receive a Parangat completion certificate. Government-aligned courses prepare you for the relevant official examination." },
    { q: "What if I miss a class?", a: "Let your mentor know and you can join the parallel batch for that session, or use supervised lab hours to catch up. Batch sizes are kept small so catching up stays manageable." },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-800 pt-9 pb-12 text-white sm:pt-12 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" aria-hidden />
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span aria-hidden>/</span>
            <Link to="/courses" className="transition-colors hover:text-orange-400">Courses</Link>
            <span aria-hidden>/</span>
            <span className="text-slate-200">{course.short}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="animate-pop">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.14em] text-orange-300 uppercase">
                  <Sparkles className="h-3 w-3" /> {course.tag ?? "Enrolling now"}
                </span>
                <span className="rounded-full border border-white/20 bg-white/5 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.12em] text-slate-300 uppercase">{course.category}</span>
              </div>
              <h1 className="mt-4 font-display text-[1.9rem] leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-[2.6rem]">{course.title}</h1>
              <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-slate-300 sm:text-sm">{course.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { icon: Clock3, value: course.duration },
                  { icon: Layers, value: `${course.modules.length} modules` },
                  { icon: GraduationCap, value: course.eligibility },
                  { icon: MapPin, value: "Anand campus" },
                ].map(({ icon: I, value }) => (
                  <span key={value} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[10.5px] font-bold text-slate-200">
                    <I className="h-3.5 w-3.5 text-orange-400" /> {value}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={openApply} className="btn-primary">
                  Apply for this course <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("Fees & batches");
                    document.getElementById("fees")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Fees & batches
                </button>
                <Link to="/courses" className="inline-flex items-center gap-1.5 px-1 py-2 text-[11px] font-extrabold text-slate-300 transition-colors hover:text-orange-400">
                  <ArrowLeft className="h-3.5 w-3.5" /> All courses
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex -space-x-2">
                  {["RP", "AS", "SM", "JD"].map((n, i) => (
                    <span key={n} className={cn("grid h-6 w-6 place-items-center rounded-full border-2 border-navy-800 text-[7px] font-extrabold text-white", ["bg-sky-500", "bg-orange-500", "bg-emerald-500", "bg-violet-500"][i])}>{n}</span>
                  ))}
                </div>
                <p className="text-[10px] font-semibold text-slate-300">
                  <span className="font-extrabold text-white">1,200+ learners</span> trained at Parangat
                  <span className="ml-1.5 tracking-tight text-orange-400">★★★★★</span>
                </p>
                <span className="hidden items-center gap-1 text-[9.5px] font-bold text-emerald-300 sm:flex">
                  <BadgeCheck className="h-3.5 w-3.5" /> Certificate included
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 text-white"><Icon className="h-5 w-5" /></span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[8.5px] font-extrabold tracking-wider text-emerald-300 uppercase ring-1 ring-emerald-400/30">Seats open</span>
              </div>
              <p className="mt-3 text-[9.5px] font-extrabold tracking-[0.14em] text-slate-400 uppercase">Course fee</p>
              <p className="font-display text-2xl font-extrabold text-white">{course.fee} <span className="text-[10px] font-semibold text-slate-400">/ full course</span></p>
              <p className="mt-0.5 text-[10px] text-slate-400">Instalments available · no application fee</p>
              <div className="mt-3 grid gap-1.5 border-t border-white/10 pt-3">
                {[
                  { icon: CalendarDays, label: "Next batch", value: "New batch every month" },
                  { icon: Clock3, label: "Format", value: course.mode },
                  { icon: ShieldCheck, label: "Certificate", value: "Included on completion" },
                ].map(({ icon: I, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="flex items-center gap-1.5 font-semibold text-slate-400"><I className="h-3 w-3 text-orange-400" /> {label}</span>
                    <span className="text-right font-bold text-slate-200">{value}</span>
                  </div>
                ))}
              </div>
              <button type="button" onClick={openApply} className="btn-primary mt-3.5 w-full py-2.5 text-[11.5px]">
                Reserve your seat <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 py-2.5 text-[11px] font-extrabold text-white transition-colors hover:bg-white/10">
                <Phone className="h-3.5 w-3.5 text-orange-400" /> {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs + content */}
      <section id="fees" className="scroll-mt-20 bg-white py-8 sm:py-12 dark:bg-navy-900">
        <div className="container-x">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-b border-slate-200 px-1 dark:border-white/10" role="tablist" aria-label="Course information">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "relative shrink-0 px-3 py-2.5 text-[12px] font-extrabold transition-colors",
                  tab === t ? "text-orange-600 dark:text-orange-400" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white",
                )}
              >
                {t}
                <span className={cn("absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-orange-500 transition-all duration-300", tab === t ? "opacity-100" : "opacity-0")} />
              </button>
            ))}
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:gap-12">
            <div className="min-w-0">
              <div key={tab} className="animate-fade-in">
                {tab === "Overview" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="font-display text-xl font-bold sm:text-2xl">What you’ll be able to do</h2>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                        A practical, mentor-led curriculum with lab time in every session. Here’s what the course builds towards.
                      </p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {course.outcomes.map((outcome, i) => (
                          <Reveal key={outcome} delay={i * 50}>
                            <div className="group flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-[#f7f9fc] p-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:bg-white dark:border-white/10 dark:bg-white/5">
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><CheckCircle2 className="h-3.5 w-3.5" /></span>
                              <p className="text-[11.5px] leading-relaxed font-bold text-slate-700 dark:text-slate-200">{outcome}</p>
                            </div>
                          </Reveal>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                        <h3 className="flex items-center gap-1.5 font-display text-sm font-bold"><Users className="h-4 w-4 text-orange-500" /> Who this is for</h3>
                        <ul className="mt-2.5 space-y-1.5">
                          {["First-time computer learners", isCoding ? "Students exploring a tech career" : "Job seekers needing office skills", "Working adults updating their skills"].map((item) => (
                            <li key={item} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" /> {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                        <h3 className="flex items-center gap-1.5 font-display text-sm font-bold"><Target className="h-4 w-4 text-orange-500" /> How you’ll learn</h3>
                        <ul className="mt-2.5 space-y-1.5">
                          {["Live explanation, then guided practice", "Assignments reviewed by a mentor", "Final project and lab assessment"].map((item) => (
                            <li key={item} className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300"><CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" /> {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-3 rounded-xl bg-navy-800 p-4 text-white sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-orange-400"><Coffee className="h-4 w-4" /></span>
                        <div>
                          <p className="font-display text-[12.5px] font-bold">Not sure this is the right fit?</p>
                          <p className="mt-0.5 text-[10.5px] text-slate-300">Sit in on a demo lab session before you decide.</p>
                        </div>
                      </div>
                      <Link to="/contact" className="shrink-0 rounded-lg bg-orange-500 px-3.5 py-2 text-[10.5px] font-extrabold text-white transition-colors hover:bg-orange-600">Book a demo <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link>
                    </div>
                  </div>
                )}

                {tab === "Curriculum" && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <h2 className="font-display text-xl font-bold sm:text-2xl">Course structure</h2>
                        <p className="mt-1.5 text-[12.5px] text-slate-500 dark:text-slate-400">{course.modules.length} modules · {course.duration} · practical assessment at the end.</p>
                      </div>
                      <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[9.5px] font-extrabold tracking-wider text-slate-500 uppercase dark:border-white/15 dark:text-slate-400">Beginner friendly</span>
                    </div>

                    <ol className="mt-5 space-y-2.5">
                      {course.modules.map((module, i) => (
                        <Reveal key={module} delay={i * 40}>
                          <li className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-sm dark:border-white/10 dark:bg-white/5">
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#f7f9fc] font-display text-[10px] font-extrabold text-navy-700 ring-1 ring-slate-200 transition-colors group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500 dark:bg-white/10 dark:text-slate-200 dark:ring-white/10">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-[12px] font-bold text-slate-800 dark:text-slate-100">{module}</p>
                              <p className="mt-0.5 text-[10px] text-slate-400">Guided explanation + supervised lab exercise</p>
                            </div>
                            <span className="shrink-0 rounded bg-emerald-50 px-1.5 py-0.5 text-[8.5px] font-extrabold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">Practical</span>
                          </li>
                        </Reveal>
                      ))}
                    </ol>

                    <div className="mt-4 rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 dark:border-white/10 dark:bg-white/5">
                      <h3 className="flex items-center gap-1.5 font-display text-[13px] font-bold"><ShieldCheck className="h-4 w-4 text-orange-500" /> Assessment & certificate</h3>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                        Attendance, module assignments and a final practical assessment determine your completion certificate. Government-aligned courses also prepare you for the relevant official exam pattern.
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {["Assignments", "Lab assessment", "Completion certificate"].map((t) => <span key={t} className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">{t}</span>)}
                      </div>
                    </div>
                  </div>
                )}

                {tab === "Fees & batches" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold sm:text-2xl">Fee & payment</h2>
                      <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                        <div className="flex flex-wrap items-center justify-between gap-2 bg-navy-800 px-4 py-3 text-white">
                          <div>
                            <p className="text-[9px] font-extrabold tracking-widest text-orange-300 uppercase">Total course fee</p>
                            <p className="font-display text-xl font-extrabold">{course.fee}</p>
                          </div>
                          <span className="rounded bg-emerald-400/15 px-2 py-1 text-[8.5px] font-extrabold text-emerald-300">Instalments available</span>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-white/10">
                          {[
                            ["At admission", inr(instalments[0]), "40% · reserves your seat"],
                            ["Second month", inr(instalments[1]), "30%"],
                            ["Third month", inr(instalments[2]), "30%"],
                          ].map(([label, amount, note]) => (
                            <div key={label} className="flex items-center justify-between gap-3 px-4 py-2.5">
                              <div>
                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">{label}</p>
                                <p className="text-[9px] text-slate-400">{note}</p>
                              </div>
                              <p className="font-display text-[12px] font-extrabold text-slate-800 dark:text-white">{amount}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-400/20 dark:bg-emerald-400/10">
                          <p className="text-[9.5px] font-extrabold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">Included</p>
                          <p className="mt-1 text-[10.5px] leading-relaxed text-emerald-900/75 dark:text-emerald-100/70">Lab access, practice material and completion certificate.</p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-[#f7f9fc] p-3 dark:border-white/10 dark:bg-white/5">
                          <p className="text-[9.5px] font-extrabold tracking-wider text-slate-500 uppercase dark:text-slate-400">Not included</p>
                          <p className="mt-1 text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">External exam fees for government certifications, if you register for them.</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h2 className="font-display text-xl font-bold sm:text-2xl">Batch timings</h2>
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {timings.map((t) => (
                          <div key={t.slot} className="group rounded-xl border border-slate-200 p-3.5 transition-all hover:-translate-y-0.5 hover:border-orange-300 dark:border-white/10">
                            <p className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-orange-600 uppercase dark:text-orange-400"><Clock3 className="h-3 w-3" /> {t.slot}</p>
                            <p className="mt-1 font-display text-[13px] font-bold">{t.time}</p>
                            <p className="mt-0.5 text-[9.5px] text-slate-400">{t.note}</p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-[#f7f9fc] px-3 py-2 text-[10px] leading-relaxed text-slate-500 dark:bg-white/5 dark:text-slate-400">
                        <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" /> New batches begin every month. Weekend batches run Saturday morning; seats are confirmed after the admission form and first instalment.
                      </p>
                    </div>

                    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-400/25 dark:bg-orange-500/10">
                      <h3 className="flex items-center gap-1.5 font-display text-[13px] font-bold text-orange-900 dark:text-orange-200"><Wallet className="h-4 w-4" /> Merit support</h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-orange-900/75 dark:text-orange-100/70">Eligible learners can receive up to 15% off course fees under the 2026 merit initiative. Bring your last marksheet to the admissions desk to check eligibility.</p>
                    </div>
                  </div>
                )}

                {tab === "FAQs" && (
                  <div>
                    <h2 className="font-display text-xl font-bold sm:text-2xl">Questions about this course</h2>
                    <p className="mt-1.5 text-[12.5px] text-slate-500 dark:text-slate-400">Specific answers for {course.short}. Call us for anything not covered here.</p>
                    <div className="mt-4"><Accordion items={courseFaqs} defaultOpen={0} /></div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={openApply} className="btn-primary px-4 py-2.5 text-[11.5px]">Apply now <ArrowRight className="h-3.5 w-3.5" /></button>
                      <Link to="/contact" className="btn-ghost px-4 py-2.5 text-[11.5px]"><Phone className="h-3.5 w-3.5" /> Talk to a counsellor</Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky aside */}
            <aside className="lg:sticky lg:top-20 lg:h-fit">
              <Reveal delay={80}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-navy-800">
                  <div className="bg-navy-800 p-4 text-white">
                    <p className="text-[9.5px] font-extrabold tracking-widest text-orange-300 uppercase">Course snapshot</p>
                    <p className="mt-1 font-display text-xl font-extrabold">{course.fee}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">Full course · instalments available</p>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-white/10">
                    {[
                      { icon: Clock3, label: "Duration", value: course.duration },
                      { icon: Layers, label: "Format", value: course.mode },
                      { icon: GraduationCap, label: "Eligibility", value: course.eligibility },
                      { icon: BookOpen, label: "Modules", value: `${course.modules.length} practical modules` },
                    ].map(({ icon: I, label, value }) => (
                      <div key={label} className="flex items-start justify-between gap-3 px-4 py-2.5">
                        <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400"><I className="h-3.5 w-3.5 shrink-0 text-orange-500" /> {label}</span>
                        <span className="text-right text-[10.5px] leading-snug font-extrabold text-slate-800 dark:text-slate-100">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4">
                    <button type="button" onClick={openApply} className="btn-primary w-full py-2.5 text-[11.5px]">Apply now <ArrowRight className="h-3.5 w-3.5" /></button>
                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2.5 text-[11px] font-extrabold text-slate-700 transition-colors hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:text-slate-200">
                      <Phone className="h-3.5 w-3.5" /> Ask a question
                    </a>
                    <p className="mt-2 flex items-center justify-center gap-1 text-[9px] font-semibold text-slate-400"><Download className="h-3 w-3 text-orange-500" /> Syllabus available at the front desk</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={130}>
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-400/20 dark:bg-emerald-400/10">
                  <p className="flex items-center gap-1.5 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300"><BadgeCheck className="h-3.5 w-3.5" /> Trusted by 1,200+ learners</p>
                  <div className="mt-1.5 flex items-center gap-1 text-orange-500">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-3 w-3 fill-current" />)}
                    <span className="ml-1 text-[9px] font-bold text-emerald-800/70 dark:text-emerald-200/70">4.9 average learner rating</span>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-slate-200/70 bg-[#f7f9fc] py-11 sm:py-14 dark:border-white/10 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="Keep exploring"
              title="Related programs"
              text="Courses that pair well with this one, or that other learners compared before deciding."
            />
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60} className="h-full"><CourseCard course={c} compact /></Reveal>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/courses" className="btn-ghost px-4 py-2.5 text-[11.5px]">Compare all courses <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
