import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUp, Mail, MapPin, Menu, Phone, Send, X, Clock, Languages } from "lucide-react";

function Facebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4V10c0-.6.4-1 1-1Z" />
    </svg>
  );
}
function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.4 9h3.2v11H3.4V9Zm5.4 0h3.1v1.6c.5-.9 1.7-1.9 3.6-1.9 3 0 4.1 1.8 4.1 4.9V20h-3.2v-5.7c0-1.5-.4-2.5-1.8-2.5-1.1 0-1.8.7-2 1.5-.1.3-.2.6-.2 1V20H8.8V9Z" />
    </svg>
  );
}
function Youtube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M21.6 7.2c-.2-1-1-1.7-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.6.4c-1 .3-1.8 1-2 2C2 9 2 12 2 12s0 3 .4 4.8c.2 1 1 1.7 2 2 1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4c1-.3 1.8-1 2-2C22 15 22 12 22 12s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}
import { contact, navLinks } from "../data";
import { cn } from "../utils/cn";
import { Logo, ThemeToggle } from "./ui";
import { useLang } from "../i18n";
import { AdmissionModal } from "./AdmissionModal";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function Header() {
  const { lang, toggle, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 6);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="relative z-40 overflow-hidden bg-navy-800 text-white">
        <div className="container-x flex h-7 items-center justify-between gap-4 text-[10px] font-semibold sm:text-[10.5px]">
          <p className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate text-slate-200">
              {t("top.open")} <span className="font-extrabold text-white">{t("top.batch")}</span> {t("top.filling")}
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-4 text-slate-300">
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hidden items-center gap-1.5 transition-colors hover:text-orange-400 sm:flex">
              <Phone className="h-3 w-3" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="hidden items-center gap-1.5 transition-colors hover:text-orange-400 md:flex">
              <Mail className="h-3 w-3" /> {contact.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 isolate border-b border-slate-200/80 bg-white transition-shadow duration-300 dark:border-white/10 dark:bg-navy-900",
          scrolled && "shadow-[0_10px_30px_-18px_rgba(12,35,64,0.35)]",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "group relative rounded-md px-2.5 py-1.5 text-[12px] font-bold transition-colors",
                    isActive
                      ? "text-orange-600 dark:text-orange-400"
                      : "text-slate-600 hover:text-navy-800 dark:text-slate-300 dark:hover:text-white",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {lang === "hi" ? link.hi : link.label}
                    <span
                      className={cn(
                        "absolute bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-orange-500 transition-all duration-300",
                        isActive ? "w-4" : "w-0 group-hover:w-4",
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={t("lang.label")}
              title={t("lang.label")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-extrabold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-orange-400/50 dark:hover:text-orange-400"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{t("lang.button")}</span>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("daksh:apply"))}
              className="btn-primary hidden h-9 px-3.5 py-0 text-[11.5px] sm:inline-flex"
            >
              {t("common.apply")} <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-orange-300 hover:text-orange-600 lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="relative h-[2px] w-full bg-transparent">
          <div className="absolute inset-y-0 left-0 bg-orange-500 transition-[width] duration-150" style={{ width: `${progress}%` }} />
        </div>

        <div
          id="mobile-nav"
          className={cn(
            "absolute inset-x-0 top-full origin-top overflow-hidden border-b border-slate-200 bg-white shadow-xl transition-all duration-300 lg:hidden dark:border-white/10 dark:bg-navy-900",
            open ? "max-h-[560px] opacity-100" : "max-h-0 border-transparent opacity-0",
          )}
        >
          <nav className="container-x grid gap-1 py-4" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold transition-all",
                    isActive
                      ? "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5",
                  )
                }
              >
                {lang === "hi" ? link.hi : link.label} <ArrowRight className="h-3.5 w-3.5 opacity-40" />
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="btn-ghost py-2.5 text-xs">
                <Phone className="h-3.5 w-3.5" /> {t("common.call")}
              </a>
              <button type="button" onClick={() => { setOpen(false); window.dispatchEvent(new Event("daksh:apply")); }} className="btn-primary py-2.5 text-xs">
                {t("common.apply")}
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer() {
  const { lang, t } = useLang();
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="relative isolate overflow-hidden bg-navy-900 text-slate-300">
      <div className="absolute inset-0 bg-grid opacity-[0.07]" aria-hidden />
      <div className="absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" aria-hidden />
      <div className="container-x relative pt-14 pb-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.5fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-slate-400">{t("footer.desc")}</p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-orange-500 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title={t("footer.quick")} links={navLinks.filter((n) => n.to !== "/").map((n) => ({ label: lang === "hi" ? n.hi : n.label, to: n.to }))} />

          <FooterCol
            title={t("footer.popular")}
            links={[
              { label: "DCA", to: "/courses/dca" },
              { label: "ADCA", to: "/courses/adca" },
              { label: "CCC", to: "/courses/ccc" },
              { label: "Python Programming", to: "/courses/python-programming" },
              { label: "Artificial Intelligence", to: "/courses/artificial-intelligence" },
            ]}
          />

          <div>
            <h3 className="text-[12px] font-extrabold tracking-[0.14em] text-white uppercase">{t("footer.contact")}</h3>
            <ul className="mt-4 space-y-3 text-[12px] leading-relaxed">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                <span className="text-slate-400">{contact.address}</span>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 transition-colors hover:text-orange-400">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-orange-400" /> {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 transition-colors hover:text-orange-400">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-orange-400" /> {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Clock className="h-3.5 w-3.5 shrink-0 text-orange-400" /> {contact.hours}
              </li>
            </ul>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="mt-5"
            >
              <label htmlFor="footer-email" className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {subscribed ? t("footer.subscribed") : t("footer.newsletter")}
              </label>
              <div className="mt-2 flex overflow-hidden rounded-lg border border-white/15 bg-white/5 focus-within:border-orange-400/60">
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-xs text-white outline-none placeholder:text-slate-500"
                />
                <button type="submit" aria-label="Subscribe" className="grid w-10 place-items-center bg-orange-500 text-white transition-colors hover:bg-orange-600">
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 text-[11px] text-slate-500 sm:flex-row">
          <p>© 2026 Parangat Computer Institute. {t("footer.rights")}</p>
          <div className="flex items-center gap-5">
            <Link to="/policies" className="transition-colors hover:text-orange-400">
              {t("footer.privacy")}
            </Link>
            <Link to="/policies" className="transition-colors hover:text-orange-400">
              {t("footer.terms")}
            </Link>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-1.5 font-bold text-slate-300 transition-colors hover:text-orange-400">
              {t("footer.top")} <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h3 className="text-[12px] font-extrabold tracking-[0.14em] text-white uppercase">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-[12.5px]">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="group inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-orange-400">
              <span className="h-px w-0 bg-orange-400 transition-all duration-300 group-hover:w-3" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onApply = () => setModalOpen(true);
    window.addEventListener("daksh:apply", onApply);
    let timer: number | undefined;
    try {
      if (!localStorage.getItem("daksh-admission-seen")) {
        timer = window.setTimeout(() => {
          if (!localStorage.getItem("daksh-admission-seen")) setModalOpen(true);
        }, 2200);
      }
    } catch {
      /* ignore */
    }
    return () => {
      window.removeEventListener("daksh:apply", onApply);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const closeModal = () => {
    setModalOpen(false);
    try {
      localStorage.setItem("daksh-admission-seen", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollTop />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdmissionModal open={modalOpen} onClose={closeModal} />
      <a
        href={`https://wa.me/919512259200?text=Hello%20Parangat%2C%20I%20would%20like%20course%20details.`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Parangat on WhatsApp"
        className="fixed right-4 bottom-4 z-40 hidden h-11 items-center gap-2 rounded-full bg-emerald-500 px-4 text-xs font-extrabold text-white shadow-xl shadow-emerald-500/30 transition-all hover:-translate-y-1 hover:bg-emerald-600 sm:flex"
      >
        <span className="grid h-4 w-4 place-items-center rounded-full bg-white/20">
          <MessageDot />
        </span>
        {t("footer.whatsapp")}
      </a>
    </div>
  );
}

function MessageDot() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.2A9 9 0 1 0 12 3Zm0 2a7 7 0 0 1 0 14 7 7 0 0 1-3.6-1l-2.5.7.7-2.4A7 7 0 0 1 12 5Z" />
    </svg>
  );
}
