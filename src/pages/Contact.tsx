import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Navigation, Phone, Send, ShieldCheck, UserCheck } from "lucide-react";
import { contact, faqs } from "../data";
import { Accordion, CTABand, Reveal, SectionHead } from "../components/ui";
import { EnquiryForm } from "../components/forms";

export default function Contact() {
  const cards = [
    { icon: Phone, label: "Call us", value: contact.phone, sub: contact.phoneAlt, href: `tel:${contact.phone.replace(/\s/g, "")}`, tone: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
    { icon: Mail, label: "Email us", value: contact.email, sub: "Replies within 1 working day", href: `mailto:${contact.email}`, tone: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400" },
    { icon: Clock3, label: "Office hours", value: "Mon – Sat · 9 AM – 7 PM", sub: "Sunday · Closed", href: "#visit", tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
    { icon: MapPin, label: "Campus address", value: "Station Road, Anand", sub: "Gujarat 388001", href: "#visit", tone: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400" },
  ];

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
            <span className="text-slate-200">Contact</span>
          </nav>

          <div className="grid items-center gap-9 lg:grid-cols-[1.06fr_0.94fr]">
            <div className="animate-pop">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-emerald-300 uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                We reply within one working day
              </span>
              <h1 className="mt-5 font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Let’s talk about <span className="text-orange-400">your next step.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                Questions about a course, batch timing or fees? Call, message, or walk into the campus — a real person will guide you.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="btn-primary">
                  <Phone className="h-4 w-4" /> Call the institute
                </a>
                <a
                  href={`https://wa.me/919512259200`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border border-white/25 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
              </div>

              <div className="mt-6 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-4">
                {[
                  ["< 24 hrs", "Email reply"],
                  ["Mon–Sat", "9 AM – 7 PM"],
                  ["New batch", "Starts monthly"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-display text-[15px] leading-none font-extrabold text-white">{value}</p>
                    <p className="mt-1 text-[9px] font-bold tracking-wider text-slate-400 uppercase">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="https://media.istockphoto.com/id/2188211582/photo/contact-us-or-customer-support-hotline-businessman-touching-on-virtual-screen-contact-icons.jpg?s=612x612&w=0&k=20&c=aL_OH2_1_qoxRz1yaC2x1gASFRLFr7IXqO7QmmZ_Y_8="
                  alt="Learners and a mentor working together at the Parangat campus"
                  className="h-36 w-full object-cover sm:h-44"
                  loading="lazy"
                />
              </div>

              <div className="mt-3 space-y-1.5">
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="group flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 p-2.5 transition-all hover:-translate-y-0.5 hover:border-orange-400/40 hover:bg-white/10">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-orange-500 text-white"><Phone className="h-3.5 w-3.5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[8.5px] font-bold tracking-wider text-slate-400 uppercase">Call admissions</span>
                    <span className="block truncate text-[11px] font-extrabold text-white">{contact.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-400" />
                </a>
                <a href={`mailto:${contact.email}`} className="group flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 p-2.5 transition-all hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/10">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-sky-500 text-white"><Mail className="h-3.5 w-3.5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[8.5px] font-bold tracking-wider text-slate-400 uppercase">Email us</span>
                    <span className="block truncate text-[11px] font-extrabold text-white">{contact.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400" />
                </a>
                <div className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/5 p-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-emerald-500 text-white"><MapPin className="h-3.5 w-3.5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[8.5px] font-bold tracking-wider text-slate-400 uppercase">Visit the campus</span>
                    <span className="block text-[10px] leading-snug font-semibold text-slate-200">{contact.address}</span>
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                <p className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" /> Walk-in counselling available
                </p>
                <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-[8px] font-extrabold tracking-wider text-emerald-300 uppercase">Open now</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/70 bg-white py-10 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map(({ icon: Icon, label, value, sub, href, tone }, i) => (
            <Reveal key={label} delay={i * 60}>
              <a href={href} className="card card-hover group flex h-full min-w-0 flex-col p-3.5 sm:p-4">
                <span className={`grid h-9 w-9 place-items-center rounded-lg ${tone}`}><Icon className="h-[17px] w-[17px]" /></span>
                <p className="mt-3 text-[9px] font-extrabold tracking-wider text-slate-400 uppercase">{label}</p>
                <p className="mt-0.5 text-[11.5px] leading-snug font-extrabold break-words text-slate-800 sm:text-[12px] dark:text-white">{value}</p>
                <p className="mt-0.5 text-[10px] leading-relaxed break-words text-slate-500 dark:text-slate-400">{sub}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-12 sm:py-16 dark:from-navy-800 dark:to-navy-900">
        <div className="container-x grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-navy-800">
              <div className="border-b border-slate-200 bg-navy-800 px-5 py-4 text-white dark:border-white/10">
                <p className="text-[9px] font-extrabold tracking-[0.16em] text-orange-300 uppercase">Send an enquiry</p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-white">How can we help?</h2>
              </div>
              <div className="p-5 sm:p-6">
                <EnquiryForm kind="contact" />
              </div>
            </div>
          </Reveal>

          <div className="space-y-4" id="visit">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-800">
                <iframe
                  title="Parangat Institute location map in Anand, Gujarat"
                  src={contact.map}
                  className="h-56 w-full border-0 grayscale-[15%] sm:h-64"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-4">
                  <p className="flex items-center gap-1.5 text-[9px] font-extrabold tracking-wider text-orange-600 uppercase dark:text-orange-400"><MapPin className="h-3 w-3" /> Our campus</p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed font-semibold text-slate-700 dark:text-slate-200">{contact.address}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                    <p className="text-[10px] text-slate-400">Opp. Town Hall · 2nd floor</p>
                    <a href="https://maps.google.com/?q=Anand+Gujarat" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-extrabold text-orange-600 transition-colors hover:text-orange-700 dark:text-orange-400">
                      <Navigation className="h-3 w-3" /> Directions
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={130}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold"><UserCheck className="h-4 w-4 text-orange-500" /> Campus visit</h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Walk-in tours are welcome during office hours. Meet a mentor, see the labs and get a course recommendation before you apply.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="btn-navy py-2.5 text-[11px]"><Phone className="h-3.5 w-3.5" /> Book a visit</a>
                  <a href={`mailto:${contact.email}`} className="btn-ghost py-2.5 text-[11px]"><Send className="h-3.5 w-3.5" /> Email</a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/70 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-navy-900">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <SectionHead center={false} eyebrow="Quick answers" title="Before you call us" text="The most common questions we hear at the front desk and on the phone." />
            <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-400/25 dark:bg-orange-500/10">
              <p className="text-[11px] font-extrabold text-orange-800 dark:text-orange-300">Need an immediate response?</p>
              <a href="tel:+919512259200" className="mt-2 inline-flex items-center gap-2 font-display text-lg font-extrabold text-orange-600 dark:text-orange-400"><Phone className="h-4 w-4" /> +91 95122 59200</a>
              <p className="mt-1 text-[10px] font-semibold text-orange-900/60 dark:text-orange-100/60">Available Mon–Sat, 9:00 AM – 7:00 PM</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Accordion items={[faqs[2], faqs[4], faqs[3], faqs[0]]} defaultOpen={0} />
          </Reveal>
        </div>
      </section>
      <CTABand />
    </>
  );
}
