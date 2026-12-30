import { useEffect, useMemo, useState } from "react";
import {
  AlignJustify,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  GraduationCap,
  Heart,
  Images,
  LayoutGrid,
  MapPin,
  Maximize2,
  MonitorPlay,
  Pause,
  Play,
  Quote,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { gallery, videoTour, type GalleryItem } from "../data";
import { cn } from "../utils/cn";
import { CTABand, openApply, Reveal, SectionHead } from "../components/ui";

const categories = ["All", "Campus", "Labs", "Workshops", "Students", "Events"] as const;
type Category = (typeof categories)[number];
type Layout = "masonry" | "grid";

const moments = [
  { icon: MonitorPlay, value: "40+", label: "Active workstations" },
  { icon: Images, value: "16", label: "Moments this term" },
  { icon: Users, value: "1,200+", label: "Learners welcomed" },
  { icon: GraduationCap, value: "24", label: "Workshops a year" },
];

const reflections = [
  {
    quote: "The labs are always open for practice, and someone is always around to explain what went wrong. That changed how I study.",
    name: "Riya Patel",
    course: "ADCA · 2025 batch",
    initials: "RP",
    tone: "bg-sky-500",
  },
  {
    quote: "I came in knowing almost nothing about computers. The mentors never made me feel behind — they just kept showing me the next step.",
    name: "Amit Solanki",
    course: "DCA · 2026 batch",
    initials: "AS",
    tone: "bg-orange-500",
  },
  {
    quote: "Small batches make a real difference. You get feedback on your own code, not just a demo on the projector.",
    name: "Sanya Mehta",
    course: "Python Programming",
    initials: "SM",
    tone: "bg-emerald-500",
  },
];

const albums: { category: Exclude<Category, "All">; title: string; subtitle: string; cover: string }[] = [
  { category: "Labs", title: "Computer labs", subtitle: "Guided practice desks", cover: "lab-collaboration" },
  { category: "Workshops", title: "Workshops", subtitle: "Clinics & mentor sessions", cover: "desk-support" },
  { category: "Students", title: "Student life", subtitle: "Projects & peer learning", cover: "student-project" },
  { category: "Campus", title: "Campus spaces", subtitle: "Study zones & classrooms", cover: "workstations" },
  { category: "Events", title: "Events", subtitle: "Certificates & celebrations", cover: "graduation" },
];

const scrollToPhotos = () => document.getElementById("gallery-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function Gallery() {
  const [filter, setFilter] = useState<Category>("All");
  const [layout, setLayout] = useState<Layout>("masonry");
  const [active, setActive] = useState<number | null>(null);
  const [showSaved, setShowSaved] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("daksh-gallery-saved") || "[]");
      return Array.isArray(stored) ? stored.filter((id): id is string => typeof id === "string") : [];
    } catch {
      return [];
    }
  });

  const toggleSaved = (id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem("daksh-gallery-saved", JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    return gallery.filter((g) => {
      const inCategory = filter === "All" || g.category === filter;
      const inSaved = !showSaved || saved.includes(g.id);
      return inCategory && inSaved;
    });
  }, [filter, showSaved, saved]);

  const counts = useMemo(
    () =>
      categories.reduce<Record<string, number>>((acc, cat) => {
        acc[cat] = cat === "All" ? gallery.length : gallery.filter((g) => g.category === cat).length;
        return acc;
      }, {}),
    [],
  );

  const featured = gallery[0];
  const hero = {
    main: gallery.find((g) => g.id === "lab-collaboration") ?? gallery[0],
    secondary: gallery.find((g) => g.id === "workstations") ?? gallery[1],
    accent: gallery.find((g) => g.id === "graduation") ?? gallery[2],
    strip: gallery.find((g) => g.id === "programming-session") ?? gallery[3],
  };

  const openItem = (item: GalleryItem) => {
    const index = filtered.findIndex((g) => g.id === item.id);
    setActive(index >= 0 ? index : 0);
  };

  const chooseAlbum = (category: Exclude<Category, "All">) => {
    setFilter(category);
    setShowSaved(false);
    scrollToPhotos();
  };

  useEffect(() => {
    setActive(null);
    setAutoplay(false);
  }, [filter, showSaved]);

  useEffect(() => {
    if (active === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % filtered.length));
      if (e.key === "ArrowLeft") setActive((a) => (a === null ? a : (a - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, filtered.length]);

  useEffect(() => {
    if (active === null || !autoplay) return;
    const timer = window.setInterval(() => {
      setActive((a) => (a === null ? a : (a + 1) % filtered.length));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [active, autoplay, filtered.length]);

  useEffect(() => {
    if (!videoOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [videoOpen]);

  const current = active !== null ? filtered[active] : null;

  return (
    <>
      {/* ── Photo-led hero ───────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-navy-800 pt-10 pb-12 text-white sm:pt-14 sm:pb-16">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" aria-hidden />
        <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" aria-hidden />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" aria-hidden />

        <div className="container-x relative">
          <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-orange-400">Home</Link>
            <span aria-hidden>/</span>
            <span className="text-slate-200">Gallery</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="animate-pop">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-orange-300 uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-400" />
                </span>
                Campus life · 2026
              </span>
              <h1 className="mt-5 font-display text-[2.15rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Life at Parangat, <span className="relative whitespace-nowrap text-orange-400">frame by frame.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Step inside our labs, classrooms and celebrations. Browse by album, save the moments you like, and see what an ordinary learning day looks like.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={scrollToPhotos} className="btn-primary">
                  Explore all photos <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-navy-900">
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                  Watch campus tour <span className="text-[10px] font-bold text-slate-400">{videoTour.duration}</span>
                </button>
              </div>

              <dl className="mt-7 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {[
                  ["16", "Photos"],
                  ["05", "Albums"],
                  ["Feb 2026", "Last updated"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-[9px] font-extrabold tracking-wider text-slate-400 uppercase">{label}</dt>
                    <dd className="mt-1 font-display text-sm font-bold text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Collage */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="grid grid-cols-2 gap-3 lg:hidden">
                <div className="col-span-2 overflow-hidden rounded-xl ring-1 ring-white/15">
                  <img src={hero.main.src} alt={hero.main.title} className="aspect-[16/10] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-lg ring-1 ring-white/15">
                  <img src={hero.secondary.src} alt={hero.secondary.title} className="aspect-square w-full object-cover" loading="lazy" />
                </div>
                <div className="overflow-hidden rounded-lg ring-1 ring-white/15">
                  <img src={hero.strip.src} alt={hero.strip.title} className="aspect-square w-full object-cover" loading="lazy" />
                </div>
                <span className="col-span-2 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-extrabold text-slate-300">
                  <Camera className="h-3.5 w-3.5 text-orange-400" /> Photographed at our Anand campus
                </span>
              </div>

              <div className="relative hidden h-[400px] lg:block">
                <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-white/5 ring-1 ring-white/10" aria-hidden />
                <figure className="absolute top-2 left-0 w-[74%] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20">
                  <img src={hero.main.src} alt={hero.main.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/90 to-transparent px-3 pt-8 pb-2.5 text-[10px] font-bold text-white">
                    {hero.main.title}
                  </figcaption>
                </figure>
                <figure className="absolute right-0 bottom-0 w-[57%] overflow-hidden rounded-2xl border-4 border-navy-800 shadow-2xl">
                  <img src={hero.secondary.src} alt={hero.secondary.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </figure>
                <figure className="absolute top-0 right-1 w-[33%] overflow-hidden rounded-xl shadow-xl ring-1 ring-white/20">
                  <img src={hero.accent.src} alt={hero.accent.title} className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </figure>
                <div className="absolute top-[48%] left-0 flex animate-floaty items-center gap-2 rounded-xl border border-white/15 bg-navy-900/85 px-3 py-2 shadow-xl backdrop-blur">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-500 text-white">
                    <Images className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold text-white">16 campus moments</p>
                    <p className="text-[8px] font-semibold text-slate-400">Real photos, no stock captions</p>
                  </div>
                </div>
                <div className="absolute -bottom-3 left-6 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[8.5px] font-extrabold text-navy-800 shadow-lg">
                  <MapPin className="h-2.5 w-2.5 text-orange-500" /> Anand · Gujarat
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────── */}
      <section className="border-b border-slate-200/70 bg-white py-7 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {moments.map(({ icon: Icon, value, label }, i) => (
            <Reveal key={label} delay={i * 55}>
              <div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f7f9fc] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-white dark:border-white/10 dark:bg-white/5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-orange-600 shadow-sm transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-white/10 dark:text-orange-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base leading-none font-extrabold text-navy-800 dark:text-white">{value}</p>
                  <p className="mt-1 text-[9.5px] leading-tight font-bold text-slate-500 sm:text-[10px] dark:text-slate-400">{label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Albums ────────────────────────────────────────────────────── */}
      <section className="border-b border-slate-200/70 bg-[#f7f9fc] py-11 sm:py-14 dark:border-white/10 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Browse by album</span>
                <h2 className="mt-2 font-display text-2xl font-bold sm:text-[1.9rem]">Start with a space</h2>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">Tap an album to filter the wall below.</p>
              </div>
              <button type="button" onClick={scrollToPhotos} className="link-arrow text-[11.5px]">
                See the full wall <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {albums.map((album, i) => {
              const cover = gallery.find((g) => g.id === album.cover) ?? gallery[i];
              const isActive = filter === album.category && !showSaved;
              return (
                <Reveal key={album.category} delay={i * 55} className={cn(i === albums.length - 1 && "col-span-2 lg:col-span-1")}>
                  <button
                    type="button"
                    onClick={() => chooseAlbum(album.category)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative block h-40 w-full overflow-hidden rounded-xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-44",
                      isActive ? "border-orange-400 ring-2 ring-orange-400/40" : "border-slate-200 dark:border-white/10",
                    )}
                  >
                    <img src={cover.src} alt={album.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/45 to-navy-900/5 transition-opacity group-hover:from-navy-900/95" />
                    <span className="absolute top-2.5 left-2.5 rounded bg-white/90 px-2 py-0.5 text-[8px] font-extrabold tracking-wider text-navy-800 uppercase backdrop-blur">
                      {counts[album.category]} photos
                    </span>
                    <div className="absolute right-3 bottom-3 left-3">
                      <p className="font-display text-[12.5px] font-bold text-white">{album.title}</p>
                      <p className="mt-0.5 flex items-center justify-between gap-1 text-[8.5px] font-semibold text-white/65">
                        <span className="truncate">{album.subtitle}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Featured ──────────────────────────────────────────────────── */}
      <section className="bg-white py-11 sm:py-14 dark:bg-navy-900">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow"><span className="h-px w-5 bg-orange-500" /> Moment of the month</span>
                <h2 className="mt-2 font-display text-2xl font-bold sm:text-[1.9rem]">The classroom, up close</h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-extrabold text-orange-700 dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-300">
                <Sparkles className="h-3 w-3" /> Editor’s pick
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-5 grid overflow-hidden rounded-2xl border border-slate-200 bg-[#f7f9fc] shadow-xl transition-shadow hover:shadow-2xl lg:grid-cols-[1.15fr_1fr] dark:border-white/10 dark:bg-navy-800">
              <button type="button" onClick={() => openItem(featured)} className="group relative block overflow-hidden text-left" aria-label={`View featured photo: ${featured.title}`}>
                <img src={featured.src} alt={featured.title} className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80 lg:h-full lg:min-h-[340px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/5 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-[9px] font-extrabold tracking-wider text-navy-800 uppercase shadow-sm backdrop-blur">
                  <Camera className="h-3 w-3 text-orange-500" /> {featured.category}
                </span>
                <span className="absolute right-4 bottom-4 grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/40 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:ring-orange-500">
                  <Maximize2 className="h-4 w-4" />
                </span>
                <div className="absolute bottom-4 left-4 text-[10px] font-bold text-white/80">{featured.location}</div>
              </button>

              <div className="flex flex-col justify-center p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-bold text-slate-400">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-orange-500" /> {featured.location}</span>
                  <span className="flex items-center gap-1.5"><CalendarDays className="h-3 w-3 text-orange-500" /> {featured.date}</span>
                </div>
                <h3 className="mt-3 font-display text-xl leading-tight font-bold sm:text-2xl">{featured.title}</h3>
                <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">{featured.caption}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" onClick={() => openItem(featured)} className="btn-primary px-4 py-2.5 text-[11.5px]">
                    Open photo <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaved(featured.id)}
                    aria-pressed={saved.includes(featured.id)}
                    aria-label={saved.includes(featured.id) ? "Remove featured photo from saved photos" : "Save featured photo"}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[11.5px] font-extrabold transition-all hover:-translate-y-0.5",
                      saved.includes(featured.id)
                        ? "border-orange-300 bg-orange-50 text-orange-700 dark:border-orange-400/40 dark:bg-orange-500/10 dark:text-orange-300"
                        : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-200",
                    )}
                  >
                    <Heart className={cn("h-3.5 w-3.5", saved.includes(featured.id) && "fill-orange-500 text-orange-500")} />
                    {saved.includes(featured.id) ? "Saved" : "Save photo"}
                  </button>
                  <button type="button" onClick={openApply} className="btn-ghost px-4 py-2.5 text-[11.5px]">
                    Book a campus visit
                  </button>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                  <div className="flex -space-x-2">
                    {["RP", "AS", "SM"].map((n, i) => (
                      <span key={n} className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-white text-[8px] leading-none font-extrabold text-white dark:border-navy-800", ["bg-sky-500", "bg-orange-500", "bg-emerald-500"][i])}>
                        {n}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] leading-relaxed font-semibold text-slate-500 dark:text-slate-400">Real classrooms, real batches — photographed at our Anand campus.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Video tour ────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-navy-800 py-11 sm:py-14">
        <div className="absolute inset-0 bg-grid opacity-[0.12]" aria-hidden />
        <div className="absolute -top-20 right-10 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <Reveal>
            <span className="text-[10px] font-extrabold tracking-[0.18em] text-orange-300 uppercase">Campus tour · {videoTour.duration}</span>
            <h2 className="mt-2.5 font-display text-2xl leading-tight font-bold text-white sm:text-[1.9rem]">{videoTour.title}</h2>
            <p className="mt-2.5 max-w-md text-[12.5px] leading-relaxed text-slate-300">{videoTour.text}</p>
            <ul className="mt-4 space-y-2">
              {["Walk through the computer labs", "See a live mentor-led session", "Meet learners from current batches"].map((line) => (
                <li key={line} className="flex items-start gap-2 text-[11.5px] font-semibold text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" /> {line}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button type="button" onClick={() => setVideoOpen(true)} className="btn-primary px-4 py-2.5 text-[11.5px]">
                <Play className="h-3.5 w-3.5 fill-current" /> Play tour
              </button>
              <a href="tel:+919512259200" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-[11.5px] font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10">
                Book an in-person visit
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
              aria-label="Play the Parangat campus tour video"
            >
              <img src={videoTour.poster} alt="Students working together in the Parangat computer lab" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
              <div className="absolute inset-0 bg-navy-900/35 transition-colors group-hover:bg-navy-900/25" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-navy-900 shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white">
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </span>
              </span>
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded bg-navy-900/70 px-2 py-1 text-[9px] font-extrabold tracking-wider text-white uppercase backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> Campus film
              </span>
              <span className="absolute right-3 bottom-3 rounded bg-navy-900/75 px-2 py-1 text-[9px] font-extrabold text-white backdrop-blur">{videoTour.duration}</span>
              <span className="absolute bottom-3 left-3 rounded bg-white/90 px-2 py-1 text-[8.5px] font-extrabold tracking-wider text-navy-800 uppercase backdrop-blur">Live from our labs</span>
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── Filterable wall ──────────────────────────────────────────── */}
      <section id="gallery-grid" className="scroll-mt-24 bg-[#f7f9fc] py-11 sm:py-14 dark:bg-navy-900">
        <div className="container-x">
          <Reveal>
            <SectionHead
              center
              eyebrow="The full collection"
              title="Every moment, one wall"
              text="Filter by album, switch layouts, and tap the heart to keep photos you want to revisit."
            />
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm lg:flex-row lg:items-center lg:justify-between dark:border-white/10 dark:bg-navy-800">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    aria-pressed={filter === cat && !showSaved}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold transition-all duration-300",
                      filter === cat && !showSaved
                        ? "border-navy-800 bg-navy-800 text-white shadow-sm dark:border-orange-500 dark:bg-orange-500"
                        : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-orange-400",
                    )}
                  >
                    {cat}
                    <span className={cn("rounded-full px-1.5 py-px text-[9px] font-extrabold", filter === cat && !showSaved ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400")}>
                      {counts[cat]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:justify-end lg:border-t-0 lg:pt-0 dark:border-white/10">
                <p className="text-[10.5px] font-semibold text-slate-400">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200">{filtered.length}</span> {filtered.length === 1 ? "photo" : "photos"} {showSaved ? "saved" : filter === "All" ? "total" : `in ${filter.toLowerCase()}`}
                </p>
                <div className="flex items-center rounded-lg border border-slate-200 bg-[#f7f9fc] p-0.5 dark:border-white/10 dark:bg-white/5" role="group" aria-label="Gallery layout">
                  <button
                    type="button"
                    onClick={() => setLayout("masonry")}
                    aria-pressed={layout === "masonry"}
                    aria-label="Masonry layout"
                    title="Masonry layout"
                    className={cn("grid h-7 w-8 place-items-center rounded-md transition-all", layout === "masonry" ? "bg-white text-orange-600 shadow-sm dark:bg-white/15 dark:text-orange-400" : "text-slate-400 hover:text-slate-700 dark:hover:text-white")}
                  >
                    <AlignJustify className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayout("grid")}
                    aria-pressed={layout === "grid"}
                    aria-label="Grid layout"
                    title="Grid layout"
                    className={cn("grid h-7 w-8 place-items-center rounded-md transition-all", layout === "grid" ? "bg-white text-orange-600 shadow-sm dark:bg-white/15 dark:text-orange-400" : "text-slate-400 hover:text-slate-700 dark:hover:text-white")}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-white/15 dark:bg-white/5">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-orange-50 text-orange-500 dark:bg-orange-500/10">
                <Heart className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">No saved photos yet</h3>
              <p className="mx-auto mt-1 max-w-sm text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                Tap the heart on any photo to build your own shortlist. Saved photos stay on this device.
              </p>
              <button type="button" onClick={() => setShowSaved(false)} className="btn-navy mt-4 px-4 py-2.5 text-[11.5px]">
                Browse all photos
              </button>
            </div>
          ) : (
            <div key={`${filter}-${layout}-${showSaved}-${saved.length}`} className={cn("animate-fade-in mt-6", layout === "masonry" ? "columns-1 gap-4 sm:columns-2 lg:columns-3" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3")}>
              {filtered.map((img, i) => (
                <GalleryCard
                  key={img.id}
                  img={img}
                  layout={layout}
                  onOpen={() => setActive(i)}
                />
              ))}
            </div>
          )}

          <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[10.5px] font-semibold text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Photographed at our Anand campus. Faces may be representative of our learning environment.
          </p>
        </div>
      </section>

      {/* ── Reflections ───────────────────────────────────────────────── */}
      <section className="border-y border-slate-200/70 bg-white py-11 sm:py-14 dark:border-white/10 dark:bg-navy-800">
        <div className="container-x">
          <Reveal>
            <SectionHead eyebrow="In their words" title="What learners notice first" text="Ask anyone who has studied here — the atmosphere is as important as the syllabus." />
          </Reveal>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {reflections.map((r, i) => (
              <Reveal key={r.name} delay={i * 70}>
                <figure className="card card-hover group h-full p-5">
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-orange-300 transition-colors group-hover:text-orange-500 dark:text-orange-400/50" />
                    <span className="text-[10px] tracking-widest text-orange-500" aria-label="5 out of 5 stars">★★★★★</span>
                  </div>
                  <blockquote className="mt-3 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">“{r.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-2.5 border-t border-slate-100 pt-3.5 dark:border-white/10">
                    <span className={cn("grid h-8 w-8 place-items-center rounded-full text-[9px] font-extrabold text-white", r.tone)}>{r.initials}</span>
                    <div>
                      <p className="text-[11.5px] font-extrabold text-slate-800 dark:text-white">{r.name}</p>
                      <p className="text-[9.5px] font-semibold text-slate-400">{r.course}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9fc] py-9 dark:bg-navy-900">
        <div className="container-x flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:text-left dark:border-white/10 dark:bg-white/5">
          <div>
            <h3 className="font-display text-base font-bold sm:text-lg">Want to see the labs for yourself?</h3>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">Walk-in campus tours are available Monday to Saturday, 9:00 AM – 7:00 PM.</p>
          </div>
          <a href="tel:+919512259200" className="btn-navy shrink-0">
            Book a campus visit <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
      <CTABand />

      {/* ── Lightbox ──────────────────────────────────────────────────── */}
      {current && active !== null && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label="Gallery photo viewer">
          <button type="button" onClick={() => setActive(null)} aria-label="Dismiss photo viewer overlay" className="animate-fade-in absolute inset-0 cursor-default bg-navy-900/95 backdrop-blur-sm" />

          <div className="animate-pop relative z-10 flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/10 bg-navy-800 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div className="min-w-0">
                <p className="text-[9px] font-extrabold tracking-[0.16em] text-orange-400 uppercase">
                  {current.category} · {active + 1} of {filtered.length}
                </p>
                <h2 className="mt-0.5 truncate font-display text-sm font-bold text-white sm:text-base">{current.title}</h2>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button type="button" onClick={() => setActive(null)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange-500">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-navy-900">
              <img key={current.id} src={current.src} alt={current.title} className="animate-fade-in max-h-[50vh] w-full object-contain sm:max-h-[58vh]" />
              <button
                type="button"
                onClick={() => setActive((a) => (a! - 1 + filtered.length) % filtered.length)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-navy-900/70 text-white ring-1 ring-white/20 backdrop-blur transition-all hover:scale-110 hover:bg-orange-500 sm:left-3"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActive((a) => (a! + 1) % filtered.length)}
                aria-label="Next photo"
                className="absolute top-1/2 right-2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-navy-900/70 text-white ring-1 ring-white/20 backdrop-blur transition-all hover:scale-110 hover:bg-orange-500 sm:right-3"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAutoplay((p) => !p)}
                aria-pressed={autoplay}
                className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-md bg-navy-900/75 px-2.5 py-1.5 text-[9px] font-extrabold text-white ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-orange-500"
              >
                {autoplay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current" />}
                {autoplay ? "Pause slideshow" : "Slideshow"}
              </button>
            </div>

            <div className="border-t border-white/10 px-4 py-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-[11.5px] leading-relaxed text-slate-300">{current.caption}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[9.5px] font-bold text-slate-400">
                    <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-orange-400" /> {current.location}</span>
                    <span className="flex items-center gap-1.5"><CalendarDays className="h-3 w-3 text-orange-400" /> {current.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <a href="tel:+919512259200" className="rounded-md border border-white/15 bg-white/5 px-3 py-2 text-[10px] font-extrabold text-white transition-colors hover:bg-white/10">
                    Visit campus
                  </a>
                  <button type="button" onClick={openApply} className="rounded-md bg-orange-500 px-3 py-2 text-[10px] font-extrabold text-white transition-colors hover:bg-orange-600">
                    Apply now
                  </button>
                </div>
              </div>

              <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
                {filtered.map((thumb, i) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View ${thumb.title}`}
                    aria-current={i === active}
                    className={cn("relative h-10 w-14 shrink-0 overflow-hidden rounded transition-all", i === active ? "ring-2 ring-orange-500" : "opacity-55 hover:opacity-100")}
                  >
                    <img src={thumb.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Video modal ───────────────────────────────────────────────── */}
      {videoOpen && (
        <div className="fixed inset-0 z-[96] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="tour-title">
          <button type="button" onClick={() => setVideoOpen(false)} aria-label="Dismiss campus tour overlay" className="animate-fade-in absolute inset-0 cursor-default bg-navy-900/95 backdrop-blur-sm" />
          <div className="animate-pop relative z-10 w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-navy-900 shadow-2xl">
            <div className="flex items-start justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-[9px] font-extrabold tracking-[0.16em] text-orange-400 uppercase">Campus tour · {videoTour.duration}</p>
                <h2 id="tour-title" className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">{videoTour.title}</h2>
              </div>
              <button type="button" onClick={() => setVideoOpen(false)} aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange-500">
                <X className="h-4 w-4" />
              </button>
            </div>
            <video src={videoTour.src} poster={videoTour.poster} controls autoPlay playsInline className="max-h-[70vh] w-full bg-black object-contain">
              Your browser does not support embedded video.
            </video>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
              <p className="text-[10px] font-semibold text-slate-400">A short look at an everyday session in our computer labs.</p>
              <a href="tel:+919512259200" className="rounded-md bg-orange-500 px-3 py-2 text-[10px] font-extrabold text-white transition-colors hover:bg-orange-600">
                Book an in-person visit
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function GalleryCard({
  img,
  layout,
  onOpen,
}: {
  img: GalleryItem;
  layout: Layout;
  onOpen: () => void;
}) {
  return (
    <Reveal
      delay={0}
      className={cn("block break-inside-avoid", layout === "masonry" ? "pb-4 last:pb-0" : "h-full")}
    >
      <div className="group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-[0_1px_2px_rgba(15,35,64,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_20px_40px_-24px_rgba(15,35,64,0.45)] dark:border-white/10 dark:bg-white/5 dark:hover:border-orange-400/40">
        <button type="button" onClick={onOpen} aria-label={`View photo: ${img.title}`} className="block w-full text-left">
          <img
            src={img.src}
            alt={img.title}
            loading="lazy"
            className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", layout === "grid" ? "aspect-[4/3]" : img.ratio)}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute top-3 left-3 rounded border border-white/20 bg-white/90 px-2 py-1 text-[8px] font-extrabold tracking-[0.1em] text-navy-800 uppercase backdrop-blur">
            {img.category}
          </span>
          <div className="absolute right-3.5 bottom-3 left-3.5">
            <p className="font-display text-[12px] leading-snug font-bold text-white sm:text-[13px]">{img.title}</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-1 truncate text-[8.5px] font-semibold text-white/65">
                <MapPin className="h-2.5 w-2.5 shrink-0" /> {img.location}
              </span>
              <span className="hidden shrink-0 items-center gap-1 text-[8.5px] font-bold text-white/55 sm:flex">
                View <ArrowUpRight className="h-2.5 w-2.5" />
              </span>
            </div>
          </div>
        </button>
      </div>
    </Reveal>
  );
}
