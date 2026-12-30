import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  Laptop2,
  Layers,
  Lightbulb,
  MapPin,
  MonitorPlay,
  Rocket,
  School,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wifi,
} from "lucide-react";
import { faqs, stats, whyChoose } from "../data";
import classroomPracticeSessionImg from "../img/classroom-practice-session.png";
import campusTrainingSessionImg from "../img/campus-training-session.jpeg";
import studentsComputerTrainingImg from "../img/students-computer-training.png";
import dakshPortrait from "../assets/mentor-daksh.jpg";
import jigneshPortrait from "../assets/mentor-jignesh.jpg";
import priyaPortrait from "../assets/mentor-priya.jpg";
import rohanPortrait from "../assets/mentor-rohan.jpg";
import { Accordion, CTABand, iconMap, openApply, Reveal, SectionHead } from "../components/ui";
import { cn } from "../utils/cn";

const pillars = [
  {
    key: "mission",
    label: "Our mission",
    hint: "Why we exist",
    icon: Target,
    title: "Practical digital education for everyone",
    text: "To make practical, structured and genuinely useful computer education accessible to every learner in our community — regardless of where they are starting from.",
    points: ["Affordable, clearly priced courses", "Small batches with real lab time", "Support without judgement or gatekeeping"],
  },
  {
    key: "vision",
    label: "Our vision",
    hint: "Where we’re going",
    icon: Eye,
    title: "No learner held back by technology",
    text: "A future where a lack of confidence with everyday technology never limits someone’s education, career or independence.",
    points: ["Digital confidence from day one", "More women entering tech work", "Local talent building local solutions"],
  },
  {
    key: "approach",
    label: "Our approach",
    hint: "How we teach",
    icon: Lightbulb,
    title: "Learn it, try it, then own it",
    text: "Every concept is explained simply and practised immediately. Mentors sit with you until the step clicks, then stretch you with something slightly harder.",
    points: ["Guided lab practice in every session", "Feedback on your own work, not just demos", "A final project you can actually show"],
  },
];

const milestones = [
  { year: "2018", title: "The first classroom", text: "Parangat opens in Anand with a small computer lab and a big commitment to practical teaching." },
  { year: "2020", title: "Certification pathways", text: "CCC and NIELIT-aligned preparation introduced for government employment aspirants." },
  { year: "2022", title: "Dedicated coding labs", text: "Programming tracks in Python, Java and C/C++ added with project-based mentoring." },
  { year: "2024", title: "Skills for what’s next", text: "Web development and Artificial Intelligence foundations bring modern tech into the curriculum." },
  { year: "2026", title: "1,200+ learners strong", text: "A growing community of students, alumni and mentors across Anand and nearby regions." },
];

const mentors = [
  {
    name: "Daksh Patel",
    role: "Founder & Academic Director",
    descriptor: "Educator focused on practical, career-ready computer skills.",
    image: dakshPortrait,
  },
  {
    name: "Jignesh Mehta",
    role: "Senior Programming Faculty",
    descriptor: "Programmer who turns complex logic into plain language.",
    image: jigneshPortrait,
  },
  {
    name: "Priya Shah",
    role: "Computer Applications Trainer",
    descriptor: "Trainer who makes first-time technology feel effortless.",
    image: priyaPortrait,
  },
  {
    name: "Rohan Desai",
    role: "AI & Data Mentor",
    descriptor: "Mentor who teaches AI through real, portfolio-ready projects.",
    image: rohanPortrait,
  },
];

const campusFacts = [
  { icon: MapPin, label: "Campus", value: "Station Road, Anand" },
  { icon: Building2, label: "Labs", value: "3 computer labs" },
  { icon: MonitorPlay, label: "Systems", value: "40+ workstations" },
  { icon: Wifi, label: "Facilities", value: "Campus-wide internet" },
  { icon: CalendarCheck, label: "Batches", value: "Weekday & weekend" },
  { icon: ShieldCheck, label: "Since", value: "2018 · 8 years teaching" },
];

const timelineIcons = [School, BadgeCheck, Laptop2, Sparkles, Users];

export default function About() {
  const [pillar, setPillar] = useState("mission");
  const active = pillars.find((p) => p.key === pillar) ?? pillars[0];
  const ActiveIcon = active.icon;

  return (
    <>
      {/* Hero with a photo panel */}
      <section className="relative isolate overflow-hidden bg-navy-800 pt-10 pb-12 text-white sm:pt-14 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" aria-hidden />
        <div className="absolute -top-24 -right-20 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span aria-hidden>/</span>
            <span className="text-slate-200">About</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-pop">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-orange-300 uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-400" />
                </span>
                About Parangat · Since 2018
              </span>
              <h1 className="mt-5 font-display text-[2.1rem] leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Practical education. <span className="text-orange-400">Genuine confidence.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                A skills-first institute in Anand, Gujarat, built to help learners turn everyday computer knowledge into meaningful opportunity.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/courses" className="btn-primary">
                  Explore programs <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20">
                  <MapPin className="h-4 w-4" /> Visit the campus
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-[10.5px] font-bold text-slate-300">
                {["Recognised certification", "Small batches", "Mentor support"].map((b) => (
                  <span key={b} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-orange-400" /> {b}</span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid gap-3">
                <div className="overflow-hidden rounded-xl ring-1 ring-white/15">
                  <img src={classroomPracticeSessionImg} alt="A Parangat mentor guiding learners in a technology class" className="aspect-[16/10] w-full object-cover" loading="lazy" />
                </div>
                <div className="hidden grid-cols-[1.3fr_0.7fr] gap-3 sm:grid">
                  <div className="overflow-hidden rounded-lg ring-1 ring-white/15">
                    <img
                      src={campusTrainingSessionImg}
                      alt="Students working together during a programming session"
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-center rounded-lg border border-white/15 bg-white/[0.06] p-3 backdrop-blur">
                    <p className="font-display text-lg leading-none font-extrabold text-white">8 yrs</p>
                    <p className="mt-1 text-[8.5px] font-bold tracking-wider text-slate-400 uppercase">of practical teaching</p>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[92%] rounded-full bg-orange-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 -bottom-4 rounded-xl border border-white/15 bg-navy-900/95 px-3 py-2 shadow-2xl backdrop-blur sm:-right-4">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-white"><Users className="h-4 w-4" /></span>
                  <div>
                    <p className="text-[10px] font-extrabold text-white">1,200+ learners</p>
                    <p className="text-[8px] font-semibold text-slate-400">and counting</p>
                  </div>
                </div>
              </div>
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded bg-white/90 px-2 py-1 text-[8.5px] font-extrabold tracking-wider text-navy-800 uppercase backdrop-blur">
                <BadgeCheck className="h-3 w-3 text-emerald-500" /> Anand campus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200/70 bg-white py-8 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 55}>
              <div className="group rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:bg-white dark:border-white/10 dark:bg-white/5">
                <p className="font-display text-2xl font-extrabold text-navy-800 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">{stat.value}</p>
                <p className="mt-1 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-12 sm:py-16 dark:bg-navy-900">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal className="relative">
            <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl dark:border-white/10 dark:bg-white/5">
              <img src={studentsComputerTrainingImg} alt="Parangat mentor supporting learners in a technology class" className="aspect-[4/3.3] w-full rounded-xl object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </div>
            <div className="absolute -right-3 -bottom-5 w-40 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl sm:-right-5 dark:border-white/10 dark:bg-navy-800">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-white"><Users className="h-4 w-4" /></span>
                <div>
                  <p className="font-display text-base leading-none font-extrabold text-slate-900 dark:text-white">1,200+</p>
                  <p className="mt-1 text-[8.5px] font-bold tracking-wide text-slate-400 uppercase">Students trained</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-3 -left-3 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9.5px] font-extrabold text-slate-700 shadow-md dark:border-white/10 dark:bg-navy-800 dark:text-slate-200">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" /> Since 2018
            </div>
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Who we are</span>
            <h2 className="mt-3 font-display text-[1.8rem] leading-tight font-bold sm:text-[2.35rem]">Built for real-world capability</h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Parangat Computer Institute is dedicated to delivering practical, structured and technology-centred computer education. Our courses focus on cultivating immediate digital skills through hands-on laboratory exercises, interactive learning and comprehensive support.
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              We believe confidence comes from doing. That’s why every session includes guided practice, every learner gets mentor feedback, and every course ends with something you can show — a project, a certificate and a new capability.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { icon: MonitorPlay, text: "Lab-first teaching approach" },
                { icon: GraduationCap, text: "Recognised certification tracks" },
                { icon: HeartHandshake, text: "Supportive, personal guidance" },
                { icon: Rocket, text: "Career-focused curriculum" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-[11.5px] font-bold text-slate-700 dark:text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"><Icon className="h-3.5 w-3.5" /></span>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border-l-2 border-orange-500 bg-[#f7f9fc] py-3 pr-3 pl-4 dark:bg-white/5">
              <p className="text-[12.5px] leading-relaxed text-slate-600 italic dark:text-slate-300">“Our goal is simple — every learner leaves with skills they can use from day one.”</p>
              <p className="mt-2 text-[10px] font-extrabold tracking-wide text-navy-800 uppercase dark:text-slate-200">Daksh Patel · Founder</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={openApply} className="btn-primary px-4 py-2.5 text-[11.5px]">
                Apply for admission <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <Link to="/gallery" className="link-arrow text-[11.5px]">
                See our campus <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / vision / approach */}
      <section className="relative isolate overflow-hidden border-y border-slate-200/70 bg-[#f7f9fc] py-12 sm:py-16 dark:border-white/10 dark:bg-navy-800">
        <div className="absolute inset-0 bg-grid opacity-[0.25] dark:opacity-[0.05]" aria-hidden />
        <div className="container-x relative">
          <Reveal>
            <SectionHead eyebrow="What guides us" title="Mission, vision & approach" text="Three ideas shape every course, classroom and conversation at Parangat." />
          </Reveal>

          <div className="mt-7 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="flex flex-col gap-2" role="tablist" aria-label="Mission, vision and approach">
                {pillars.map(({ key, label, hint, icon: Icon }) => {
                  const isActive = key === pillar;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setPillar(key)}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all duration-300",
                        isActive
                          ? "border-navy-800 bg-navy-800 text-white shadow-lg dark:border-orange-500 dark:bg-orange-500"
                          : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-orange-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-orange-400/40",
                      )}
                    >
                      <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors", isActive ? "bg-white/15 text-orange-300 dark:bg-white/20 dark:text-white" : "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400")}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[13px] font-bold">{label}</span>
                        <span className={cn("mt-0.5 block truncate text-[10px] font-semibold", isActive ? "text-white/70" : "text-slate-400")}>
                          {hint}
                        </span>
                      </span>
                      <ArrowRight className={cn("h-3.5 w-3.5 shrink-0 transition-all duration-300", isActive ? "text-white" : "-translate-x-1 text-slate-300 group-hover:translate-x-0 group-hover:text-orange-500")} />
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                <p className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-orange-600 uppercase dark:text-orange-400">
                  <ShieldCheck className="h-3.5 w-3.5" /> Our promise
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Clear fees, patient teaching and an honest answer if a course isn’t the right fit. No pressure, no hidden additions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div key={active.key} className="animate-fade-in flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-white/5">
                <div>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-800 text-orange-400">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl leading-tight font-bold sm:text-2xl">{active.title}</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">{active.text}</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {active.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 rounded-lg bg-[#f7f9fc] px-3 py-2 text-[11px] font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <Users className="h-3.5 w-3.5 text-orange-500" /> Applied in every batch, every week
                  </p>
                  <button type="button" onClick={openApply} className="inline-flex items-center gap-1 text-[11px] font-extrabold text-orange-600 transition-all hover:gap-2 dark:text-orange-400">
                    See admissions <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white py-12 sm:py-16 dark:bg-navy-900">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Our journey</span>
            <h2 className="mt-3 font-display text-[1.8rem] leading-tight font-bold sm:text-[2.2rem]">Growing with our learners</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
              From a single lab to a full learning community. Each milestone has been shaped by the questions and ambitions of our students.
            </p>
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center gap-2 text-[11px] font-extrabold text-slate-800 dark:text-white"><Building2 className="h-4 w-4 text-orange-500" /> Anand, Gujarat</div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">Station Road campus · 3 computer labs · 40+ active workstations · walk-in counselling Mon–Sat.</p>
              <div className="mt-3 border-t border-slate-200 pt-3 text-[10px] font-bold text-slate-500 dark:border-white/10 dark:text-slate-400">
                12+ programs · 24 workshops a year · mentor support in every batch
              </div>
            </div>
            <Link to="/gallery" className="link-arrow mt-5 inline-flex text-[11.5px]">
              See life on campus <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="relative">
            <div className="absolute top-2 bottom-2 left-[15px] w-px bg-slate-200 dark:bg-white/15" aria-hidden />
            <div className="space-y-4">
              {milestones.map((m, i) => {
                const Icon = timelineIcons[i] ?? Sparkles;
                return (
                  <Reveal key={m.year} delay={i * 70}>
                    <div className="group relative flex gap-4">
                      <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-white bg-navy-800 text-white shadow transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 dark:border-navy-900">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-orange-200 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:group-hover:border-orange-400/30">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-orange-600 uppercase dark:bg-orange-500/10 dark:text-orange-400">{m.year}</span>
                          <h3 className="font-display text-[13px] font-bold">{m.title}</h3>
                        </div>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">{m.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Campus facts */}
      <section className="border-y border-slate-200/70 bg-[#f7f9fc] py-10 dark:border-white/10 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> At a glance</span>
                <h2 className="mt-2 font-display text-xl font-bold sm:text-2xl">Inside the institute</h2>
              </div>
              <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">Everything a learner needs, on one campus.</span>
            </div>
          </Reveal>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {campusFacts.map(({ icon: Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 45}>
                <div className="group h-full rounded-xl border border-slate-200 bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 dark:border-white/10 dark:bg-white/5">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-orange-500/10 dark:text-orange-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <p className="mt-2.5 text-[9px] font-extrabold tracking-wider text-slate-400 uppercase">{label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug font-bold text-slate-800 dark:text-slate-100">{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section className="bg-white py-12 sm:py-16 dark:bg-navy-900">
        <div className="container-x">
          <Reveal>
            <SectionHead eyebrow="The people behind the progress" title="Mentors who make it click" text="Experienced faculty who teach patiently, correct clearly and stay invested in your growth." />
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mentors.map((m, i) => (
              <Reveal key={m.name} delay={i * 70} className="h-full">
                <article className="group relative h-full">
                  {/* stacked card that fans out behind on hover */}
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-[26px] border border-slate-200/80 bg-white opacity-0 shadow-sm transition-all duration-500 ease-out group-hover:translate-y-2 group-hover:rotate-[-1.5deg] group-hover:opacity-100 dark:border-white/10 dark:bg-navy-800"
                  />
                  <div className="relative flex h-full flex-col rounded-[26px] border border-slate-200/80 bg-white p-3 shadow-[0_2px_10px_rgba(15,35,64,0.05)] transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-slate-300/80 group-hover:shadow-[0_26px_45px_-24px_rgba(15,35,64,0.35)] dark:border-white/10 dark:bg-navy-800 dark:group-hover:border-white/20">
                    <div className="relative overflow-hidden rounded-[20px] bg-slate-100 dark:bg-white/10">
                      <img
                        src={m.image}
                        alt={`${m.name}, ${m.role} at Parangat`}
                        loading="lazy"
                        className="aspect-[4/4.25] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex justify-center pb-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-2">
                        <Link
                          to="/contact"
                          aria-label={`Book a session with ${m.name}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-[10px] font-extrabold text-navy-800 shadow-lg ring-1 ring-black/5 backdrop-blur transition-colors hover:bg-orange-500 hover:text-white"
                        >
                          Book a session <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>

                    <div className="px-2 pt-4 pb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-[17px] leading-tight font-bold text-slate-900 dark:text-white">{m.name}</h3>
                        <span
                          className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#22c55e] text-white shadow-sm"
                          title="Verified faculty"
                          aria-label="Verified faculty"
                        >
                          <Check className="h-3 w-3 stroke-[3.5]" />
                        </span>
                      </div>
                      <p className="mt-2 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                        <span className="font-bold text-slate-700 dark:text-slate-200">{m.role}</span> — {m.descriptor}
                      </p>
                      <span className="mt-3 block h-[2px] w-8 rounded-full bg-orange-500/70 transition-all duration-500 group-hover:w-16" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f7f9fc] p-4 text-center sm:flex-row sm:text-left dark:border-white/10 dark:bg-white/5">
              <p className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                <HeartHandshake className="h-4 w-4 shrink-0 text-orange-500" />
                Every batch is supported by a mentor and a lab assistant, so nobody waits long for help.
              </p>
              <Link to="/contact" className="link-arrow shrink-0 text-[11px]">Meet the team <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-slate-200/70 bg-[#f7f9fc] py-12 sm:py-16 dark:border-white/10 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <SectionHead eyebrow="Institute values" title="Why learners choose Parangat" text="Focused, accessible and structured computer training built around student progress." />
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((v, i) => {
              const Icon = iconMap[v.icon] ?? Compass;
              return (
                <Reveal key={v.title} delay={i * 60}>
                  <div className="group h-full rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md dark:border-white/10 dark:bg-white/5">
                    <div className="flex items-start justify-between">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-orange-500/10 dark:text-orange-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-display text-[10px] font-bold text-slate-300 dark:text-white/20">0{i + 1}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[12.5px] leading-snug font-bold">{v.title}</h3>
                    <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">{v.text}</p>
                    <span className="mt-3 block h-px w-7 bg-orange-400/60 transition-all duration-500 group-hover:w-14" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-12 sm:py-16 dark:bg-navy-900">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Common questions</span>
            <h2 className="mt-3 font-display text-[1.8rem] leading-tight font-bold sm:text-[2.1rem]">About the institute</h2>
            <p className="mt-2.5 max-w-sm text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              A few things learners usually ask before joining. For anything else, our team is a call away.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button type="button" onClick={openApply} className="btn-primary px-4 py-2.5 text-[11.5px]">Admissions <Layers className="h-3.5 w-3.5" /></button>
              <Link to="/contact" className="btn-ghost px-4 py-2.5 text-[11.5px]">Ask a question</Link>
            </div>
            <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-400/25 dark:bg-orange-500/10">
              <p className="text-[10.5px] font-extrabold text-orange-800 dark:text-orange-300">Prefer a conversation?</p>
              <a href="tel:+919512259200" className="mt-1 block font-display text-base font-extrabold text-orange-600 dark:text-orange-400">+91 95122 59200</a>
              <p className="mt-0.5 text-[9.5px] font-semibold text-orange-900/60 dark:text-orange-100/60">Mon–Sat · 9:00 AM to 7:00 PM</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Accordion items={[faqs[0], faqs[1], faqs[4], faqs[5]]} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
