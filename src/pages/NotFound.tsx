import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7f9fc] py-20 sm:py-28 dark:bg-navy-900">
      <div className="absolute inset-0 bg-grid opacity-40 dark:opacity-10" aria-hidden />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400/15 blur-3xl" aria-hidden />
      <div className="container-x relative flex flex-col items-center text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-800 text-orange-400 shadow-lg">
          <Compass className="h-7 w-7" />
        </span>
        <p className="mt-5 font-display text-6xl font-extrabold tracking-tight text-navy-800 sm:text-7xl dark:text-white">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">This page took a different course.</h1>
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back to something useful.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
          <Link to="/courses" className="btn-ghost">Browse courses <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
