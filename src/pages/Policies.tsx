import { FileText, Mail, ShieldCheck } from "lucide-react";
import { contact } from "../data";
import { PageHero, Reveal } from "../components/ui";

const sections = [
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Privacy Policy",
    updated: "Last updated: February 2026",
    paragraphs: [
      "Parangat Computer Institute respects your privacy. Information submitted through our website — including your name, phone number, email address and course interest — is used only to respond to your enquiry and support your admission process.",
      "We do not sell, rent or trade personal information. Details shared for admission are stored securely and accessed only by authorised staff involved in counselling, admissions or academic administration.",
      "This website may store small preferences in your browser, such as your dark-mode setting and whether the one-time admission form has been shown. These preferences stay on your device and are not used for advertising.",
      "You may request correction or deletion of your submitted details by contacting us using the information below. Enquiries are retained only as long as necessary for admission and academic records.",
    ],
  },
  {
    id: "terms",
    icon: FileText,
    title: "Terms & Conditions",
    updated: "Effective for the 2026–27 academic year",
    paragraphs: [
      "Course content, batch timings and fees described on this website are indicative and may be updated. Final details are confirmed by the admissions team at the time of enrolment.",
      "An enquiry submitted through this website is not a confirmed admission. A seat is reserved only after the application is reviewed, fees are paid, and the required documents are submitted at the campus.",
      "Certificates are issued after successful completion of attendance, practical assignments and the final assessment as specified for each program. External certification fees, where applicable, are separate from institute course fees.",
      "Fees, once paid, are governed by the institute refund policy available at the front desk. Any change to schedules or curriculum will be communicated to enrolled students in advance.",
    ],
  },
];

export default function Policies() {
  return (
    <>
      <PageHero
        eyebrow="Information & trust"
        title={<>Policies, clearly <span className="text-orange-400">explained.</span></>}
        text="How we handle your information, and the terms that apply to admissions and learning at Parangat."
        crumb="Policies"
      />
      <section className="bg-white py-12 sm:py-16 dark:bg-navy-900">
        <div className="container-x max-w-4xl">
          <div className="grid gap-5">
            {sections.map(({ id, icon: Icon, title, updated, paragraphs }, i) => (
              <Reveal key={id} delay={i * 80}>
                <article id={id} className="card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-800 text-orange-400"><Icon className="h-[18px] w-[18px]" /></span>
                    <div>
                      <h2 className="font-display text-lg font-bold sm:text-xl">{title}</h2>
                      <p className="text-[10px] font-semibold text-slate-400">{updated}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    {paragraphs.map((p) => (
                      <p key={p.slice(0, 24)} className="text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">{p}</p>
                    ))}
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500 dark:border-white/10 dark:text-slate-400">
                    <Mail className="h-3.5 w-3.5 text-orange-500" /> Questions? Write to <a href={`mailto:${contact.email}`} className="font-extrabold text-slate-700 transition-colors hover:text-orange-600 dark:text-white dark:hover:text-orange-400">{contact.email}</a>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
