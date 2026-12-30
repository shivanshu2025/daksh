import { useEffect } from "react";
import { BadgeCheck, Phone, X } from "lucide-react";
import { EnquiryForm } from "./forms";
import { Logo } from "./ui";

export function AdmissionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="apply-title">
      <button
        type="button"
        aria-label="Close admission form"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 cursor-default bg-navy-900/70 backdrop-blur-sm"
      />
      <div className="animate-pop relative my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-navy-800">
        <div className="relative isolate overflow-hidden bg-navy-800 px-5 pt-4 pb-5 text-white">
          <div className="absolute inset-0 bg-grid opacity-20" aria-hidden />
          <div className="absolute -top-16 -right-10 h-44 w-44 rounded-full bg-orange-500/25 blur-2xl" aria-hidden />
          <div className="relative flex items-start justify-between gap-4">
            <Logo light />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-orange-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="relative mt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/15 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.14em] text-orange-300 uppercase ring-1 ring-orange-400/30">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" /> One-time welcome offer
            </span>
            <h2 id="apply-title" className="mt-2 font-display text-lg leading-tight font-bold text-white">
              Your seat is waiting. <span className="text-orange-400">Let’s begin.</span>
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-slate-300">
              Apply once — we’ll guide you through the right course, batch and fee options.
            </p>
          </div>
        </div>

        <div className="px-5 pt-4 pb-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold">Admission enquiry form</h3>
            <a href="tel:+919512259200" className="hidden items-center gap-1.5 text-[10.5px] font-bold text-navy-700 transition-colors hover:text-orange-600 sm:flex dark:text-slate-300 dark:hover:text-orange-400">
              <Phone className="h-3 w-3" /> Prefer to talk? +91 95122 59200
            </a>
          </div>
          <EnquiryForm compact dense onDone={() => {}} />
          <p className="mt-3 flex items-center gap-1.5 text-[9.5px] text-slate-400">
            <BadgeCheck className="h-3 w-3 text-emerald-500" /> This popup is shown once per visitor. You can always apply later using any Apply button.
          </p>
        </div>
      </div>
    </div>
  );
}
