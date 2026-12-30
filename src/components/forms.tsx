import { useState, type FormEvent } from "react";
import { ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, Loader2 } from "lucide-react";
import { courses } from "../data";
import { cn } from "../utils/cn";

type Mode = "Weekday" | "Weekend";

export function EnquiryForm({
  compact = false,
  kind = "admission",
  onDone,
  initialCourse,
  initialMode,
  dense = false,
}: {
  compact?: boolean;
  kind?: "admission" | "contact";
  onDone?: () => void;
  initialCourse?: string;
  initialMode?: Mode;
  dense?: boolean;
}) {
  const [mode, setMode] = useState<Mode>(initialMode ?? "Weekday");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const values = Object.fromEntries(form.entries()) as Record<string, string>;
    const next: Record<string, string> = {};
    if (!values.name || values.name.trim().length < 3) next.name = "Please enter your full name.";
    if (!/^[0-9+\-\s()]{8,15}$/.test(values.phone || "")) next.phone = "Enter a valid phone number.";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.course) next.course = "Please select a course.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("daksh-enquiries") || "[]");
        localStorage.setItem("daksh-enquiries", JSON.stringify([...saved, { ...values, mode, kind, at: new Date().toISOString() }]));
      } catch {
        /* ignore storage errors */
      }
      setStatus("done");
      onDone?.();
    }, 750);
  };

  if (status === "done") {
    return (
      <div className="animate-pop flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/70 px-6 py-10 text-center dark:border-emerald-400/25 dark:bg-emerald-400/10">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-display text-xl font-bold">Enquiry received!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Thank you for reaching out. Our admissions team will call you within one working day with the next steps.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href="tel:+919512259200" className="btn-navy">
            Call the institute
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-ghost">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn("grid gap-2.5 sm:gap-3", compact ? "sm:grid-cols-2" : "sm:grid-cols-2", dense && "gap-2.5")}>
      <Field label="Full name" error={errors.name}>
        <input name="name" autoComplete="name" placeholder="e.g. Riya Patel" className="ip" aria-invalid={!!errors.name} />
      </Field>
      <Field label="Phone number" error={errors.phone}>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 00000 00000" className="ip" aria-invalid={!!errors.phone} />
      </Field>
      <Field label="Email address" error={errors.email}>
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" className="ip" aria-invalid={!!errors.email} />
      </Field>
      <Field label={kind === "contact" ? "Subject" : "Course of interest"} error={errors.course}>
        <select name="course" defaultValue={initialCourse && courses.some((c) => c.title === initialCourse) ? initialCourse : ""} className="ip appearance-none bg-[length:16px] pr-9 [background-image:url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m4%206%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] [background-position:right_12px_center] [background-repeat:no-repeat]" aria-invalid={!!errors.course}>
          <option value="" disabled>
            Select a {kind === "contact" ? "subject" : "course"}
          </option>
          {kind === "contact" ? (
            ["Admission enquiry", "Course details", "Fees & batches", "Certificates", "Other"].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))
          ) : (
            courses.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))
          )}
        </select>
      </Field>

      {kind === "admission" && (
        <div className="sm:col-span-2">
          <span className="mb-2 block text-[11px] font-extrabold tracking-wide text-slate-600 uppercase dark:text-slate-300">Preferred batch</span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/5" role="group" aria-label="Preferred batch">
            {(["Weekday", "Weekend"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-bold transition-all",
                  mode === m
                    ? "bg-white text-navy-800 shadow-sm dark:bg-white/15 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white",
                )}
              >
                <CalendarDays className="h-3.5 w-3.5" /> {m}
              </button>
            ))}
          </div>
        </div>
      )}

      <Field label={kind === "contact" ? "Your message" : "Anything we should know? (optional)"} className="sm:col-span-2">
        <textarea
          name="message"
          rows={dense ? 1 : compact ? 2 : 3}
          placeholder={dense ? "Goals, timing or questions (optional)" : "Tell us about your goals, preferred timing or questions…"}
          className="ip resize-none"
        />
      </Field>

      <div className="flex flex-col gap-3 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:cursor-wait disabled:opacity-80">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending enquiry…
            </>
          ) : (
            <>
              {kind === "contact" ? "Send message" : "Submit application"} <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-[10.5px] text-slate-400 dark:text-slate-500">
          <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" /> Your details stay private. No spam, ever.
        </p>
      </div>
    </form>
  );
}

function Field({ label, error, children, className }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[11px] font-extrabold tracking-wide text-slate-600 uppercase dark:text-slate-300">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] font-semibold text-rose-500">{error}</span>}
    </label>
  );
}
