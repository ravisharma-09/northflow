"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import BookingCalendar from "@/components/BookingCalendar";
import PublicHeader from "@/components/public/PublicHeader";
import { SplitText } from "@/components/public/Motion";

type FormData = {
  name: string;
  email: string;
  whatsapp: string;
  businessName: string;
  services: string[];
  message: string;
};

type TextField = Exclude<keyof FormData, "services">;

function CleanInput({
  name,
  label,
  type = "text",
  textarea = false,
  required = false,
  value,
  onChange,
}: {
  name: TextField;
  label: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  value: string;
  onChange: (name: TextField, value: string) => void;
}) {
  const className = "min-h-13 w-full rounded-[14px] border border-[var(--ink)]/20 bg-[var(--background)] px-5 py-4 text-base font-semibold text-[var(--ink)] outline-none transition-all placeholder:text-[var(--ink)]/35 focus:border-[var(--ink)] focus:bg-white focus:shadow-[0_0_0_4px_var(--lime)]";

  return (
    <label className="grid gap-2 text-sm font-black text-[var(--ink)]">
      <span className="tracking-widest uppercase text-[10px] opacity-70 ml-1">{label} {required ? <span className="text-[var(--orange)]">*</span> : null}</span>
      {textarea ? (
        <textarea
          required={required}
          name={name}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          className={`${className} min-h-[140px] resize-none`}
          placeholder="Tell us about the workflow, bottleneck or system you need."
        />
      ) : (
        <input
          required={required}
          type={type}
          name={name}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          className={className}
          placeholder={label}
        />
      )}
    </label>
  );
}

const serviceList = ["Website", "Automation", "Growth", "Other"];

export default function StartYourSystem() {
  const [step, setStep] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    whatsapp: "",
    businessName: "",
    services: [],
    message: "",
  });

  useEffect(() => setMounted(true), []);

  const updateField = (field: TextField, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const toggleService = (service: string) => {
    setFormData((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }));
  };

  const handleNext = (event: FormEvent) => {
    event.preventDefault();
    setStep((current) => Math.min(current + 1, 2));
  };

  const handlePrev = () => setStep((current) => Math.max(current - 1, 0));

  const panelMotion = reduceMotion
    ? { initial: false as const, animate: { opacity: 1, x: 0 }, exit: { opacity: 1, x: 0 } }
    : { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -30 } };

  return (
    <div className="public-site relative min-h-screen overflow-x-hidden">
      <PublicHeader />

      <main className="relative min-h-[calc(100svh-90px)] px-5 py-12 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start min-w-0">

          <aside className="lg:sticky lg:top-32 mb-4 lg:mb-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--lime)] px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" /> Free call
            </p>

            <SplitText
              as="h1"
              mode="load"
              text="Tell us what you need. We'll take it from there."
              accent={["need."]}
              className="display mt-8 text-[clamp(2.8rem,7vw,6rem)]"
            />

            <p className="mt-8 max-w-lg text-lg font-medium leading-relaxed text-muted">
              A website, an app, an AI tool or a stuck project — share a few details and pick a time. On the call we look at your goal, your current tools and the right first step.
            </p>

            <ul className="mt-10 grid gap-3 text-sm font-bold">
              {["Free call, no obligation", "Clear scope and quote afterwards", "Pick a time from the live calendar"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--lime)]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div className="w-full max-w-[620px] lg:justify-self-end mx-auto lg:mx-0 relative min-w-0">

            {step < 2 ? (
              <div className="mb-6 grid grid-cols-2 gap-3" aria-label={`Step ${step + 1} of 2`}>
                {[0, 1].map((index) => (
                  <span key={index} className="h-2 overflow-hidden rounded-full border border-[var(--ink)]/15 bg-[var(--surface-strong)]">
                    <motion.span
                      className="block h-full origin-left bg-[var(--orange)]"
                      initial={false}
                      animate={{ scaleX: step >= index ? 1 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "circOut" }}
                    />
                  </span>
                ))}
              </div>
            ) : null}

            {mounted ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative min-h-[400px] overflow-hidden rounded-[28px] border border-[var(--ink)] bg-[var(--surface-strong)] p-6 shadow-[8px_8px_0_var(--ink)] sm:p-10"
              >
                <AnimatePresence mode="wait">
                  {step === 0 ? (
                    <motion.div key="personal" {...panelMotion} transition={{ duration: 0.35 }}>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--orange)]">01 · Your details</p>
                      <h2 className="display mt-4 text-4xl md:text-5xl">How should we reach you?</h2>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-muted">Start with the contact information used for the booking.</p>

                      <form onSubmit={handleNext} className="mt-10 grid gap-7">
                        <CleanInput name="name" label="Full Name" required value={formData.name} onChange={updateField} />
                        <CleanInput name="email" label="Email Address" type="email" required value={formData.email} onChange={updateField} />
                        <CleanInput name="whatsapp" label="WhatsApp Number" type="tel" value={formData.whatsapp} onChange={updateField} />

                        <button type="submit" className="group mt-4 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-8 text-sm font-black text-[var(--background)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--ink)]">
                          Continue to business details
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </form>
                    </motion.div>
                  ) : null}

                  {step === 1 ? (
                    <motion.div key="business" {...panelMotion} transition={{ duration: 0.35 }}>
                      <button type="button" onClick={handlePrev} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted hover:text-[var(--ink)] transition-colors mb-6">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--orange)]">02 · Your project</p>
                      <h2 className="display mt-4 text-4xl md:text-5xl">What are we building?</h2>

                      <form onSubmit={handleNext} className="mt-10 grid gap-8">
                        <CleanInput name="businessName" label="Company / Business Name" required value={formData.businessName} onChange={updateField} />

                        <fieldset>
                          <legend className="text-[10px] font-black uppercase tracking-widest text-[var(--ink)]/70 mb-3 ml-1">What are you looking for?</legend>
                          <div className="flex flex-wrap gap-3">
                            {serviceList.map((service) => {
                              const selected = formData.services.includes(service);
                              return (
                                <button
                                  key={service}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => toggleService(service)}
                                  className={`rounded-full border px-5 py-3 text-sm font-bold transition-colors ${
                                    selected
                                      ? "border-[var(--ink)] bg-[var(--lime)] text-[var(--ink)]"
                                      : "border-[var(--ink)]/20 bg-[var(--background)] text-[var(--ink)]/70 hover:border-[var(--ink)] hover:text-[var(--ink)]"
                                  }`}
                                >
                                  {service}
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>

                        <CleanInput name="message" label="Brief Description" textarea required value={formData.message} onChange={updateField} />

                        <button type="submit" className="group mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[var(--ink)] px-8 text-sm font-black text-[var(--background)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--ink)]">
                          Continue to booking
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </form>
                    </motion.div>
                  ) : null}

                  {step === 2 ? (
                    <motion.div key="calendar" {...panelMotion} transition={{ duration: 0.35 }}>
                      <button type="button" onClick={handlePrev} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted hover:text-[var(--ink)] transition-colors mb-6">
                        <ArrowLeft className="h-4 w-4" /> Back to details
                      </button>

                      <div className="pt-2">
                        <BookingCalendar formData={formData} onBack={handlePrev} />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
