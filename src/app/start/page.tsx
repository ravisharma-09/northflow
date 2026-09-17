"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import BookingCalendar from "@/components/BookingCalendar";
import PublicHeader from "@/components/public/PublicHeader";
import { Plus_Jakarta_Sans } from "next/font/google";

const displayFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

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
  const className = "min-h-13 w-full rounded-[12px] border border-white/60 bg-white/40 px-5 py-4 text-base font-semibold text-[#11100d] outline-none transition-all placeholder:text-[#11100d]/40 focus:bg-white focus:border-[#e08d57] focus:shadow-[0_0_0_4px_rgba(224,141,87,0.15)] shadow-inner";

  return (
    <label className="grid gap-2 text-sm font-black text-[#11100d]">
      <span className="tracking-widest uppercase text-[10px] opacity-70 ml-1">{label} {required ? <span className="text-[#e08d57]">*</span> : null}</span>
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
    <div className="public-site min-h-screen text-[#11100d] selection:bg-[#e08d57]/30 overflow-x-hidden relative bg-[#f5eee5]">

      {/* Light Theme Level-Up: Ambient Orbs and Grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-[#ffffff] to-[#e08d57]/30 blur-[100px] mix-blend-overlay"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[30%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-[#ffffff] to-[#e08d57]/20 blur-[120px]"
        />
        {/* Subtle grid overlay to give it texture */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(17,16,13,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(17,16,13,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />
      </div>

      <div className="relative z-10">
        <PublicHeader />
      </div>

      <main className="relative z-10 min-h-[calc(100svh-90px)] px-5 py-12 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start min-w-0">

          <aside className="lg:sticky lg:top-32 mb-10 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full border border-[#11100d]/10 bg-white/40 backdrop-blur-md mb-8 shadow-sm">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e08d57] opacity-75"></span>
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e08d57]"></span>
                </span>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#11100d]/60">Strategy call</p>
              </div>

              <h1 className={`${displayFont.className} text-[clamp(2.2rem,10vw,5.5rem)] font-black leading-[0.9] tracking-tighter hyphens-auto break-words`}>
                Start with the <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#11100d] to-[#e08d57]">business.</span> <br className="hidden md:inline" />
                Then design <span className="editorial-serif font-medium tracking-normal text-[#11100d]/80">the system.</span>
              </h1>

              <p className="mt-8 max-w-lg text-lg font-medium leading-relaxed text-[#11100d]/60">
                Tell us where the customer journey breaks down. We will use the call to understand the workflow, current tools and the right first layer to build.
              </p>

              <div className="mt-12 grid gap-4 text-sm font-bold text-[#11100d]/70">
                {["No public pricing assumptions", "Existing tools considered", "Booking handled by the live calendar"].map((item, i) => (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                    key={item}
                    className="flex items-center gap-4"
                  >
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/60 border border-[#11100d]/10 shadow-sm text-[#e08d57]">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </aside>

          <div className="w-full max-w-[620px] lg:justify-self-end mx-auto lg:mx-0 relative min-w-0">

            {/* Ambient glow behind the form */}
            <div className="absolute inset-0 bg-white/40 blur-3xl rounded-full -z-10" />

            {step < 2 ? (
              <div className="mb-6 grid grid-cols-2 gap-3" aria-label={`Step ${step + 1} of 2`}>
                {[0, 1].map((index) => (
                  <span key={index} className="h-1.5 overflow-hidden bg-white/40 rounded-full shadow-inner">
                    <motion.span
                      className="block h-full origin-left bg-gradient-to-r from-[#e08d57] to-[#d47b43] shadow-[0_0_10px_rgba(224,141,87,0.3)]"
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
                className="overflow-hidden rounded-[24px] border border-white/60 bg-white/40 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_32px_64px_-16px_rgba(73,50,32,0.15),inset_0_1px_1px_rgba(255,255,255,0.8)] min-h-[400px] relative"
              >
                <AnimatePresence mode="wait">
                  {step === 0 ? (
                    <motion.div key="personal" {...panelMotion} transition={{ duration: 0.35 }}>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#e08d57]">01 · Personal details</p>
                      <h2 className={`${displayFont.className} mt-4 text-4xl font-black tracking-tight`}>How should we reach you?</h2>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#11100d]/60">Start with the contact information used for the booking.</p>

                      <form onSubmit={handleNext} className="mt-10 grid gap-7">
                        <CleanInput name="name" label="Full Name" required value={formData.name} onChange={updateField} />
                        <CleanInput name="email" label="Email Address" type="email" required value={formData.email} onChange={updateField} />
                        <CleanInput name="whatsapp" label="WhatsApp Number" type="tel" value={formData.whatsapp} onChange={updateField} />

                        <button type="submit" className="group mt-4 inline-flex min-h-14 items-center justify-center gap-3 rounded-[12px] bg-[#11100d] px-8 text-sm font-black text-[#f5eee5] transition-all hover:bg-[#222] shadow-[0_8px_16px_rgba(17,16,13,0.15)] hover:shadow-[0_12px_24px_rgba(17,16,13,0.25)] hover:-translate-y-0.5">
                          Continue to business details
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-[#e08d57]" />
                        </button>
                      </form>
                    </motion.div>
                  ) : null}

                  {step === 1 ? (
                    <motion.div key="business" {...panelMotion} transition={{ duration: 0.35 }}>
                      <button type="button" onClick={handlePrev} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#11100d]/40 hover:text-[#11100d] transition-colors mb-6">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#e08d57]">02 · Business needs</p>
                      <h2 className={`${displayFont.className} mt-4 text-4xl font-black tracking-tight`}>What needs to work better?</h2>

                      <form onSubmit={handleNext} className="mt-10 grid gap-8">
                        <CleanInput name="businessName" label="Company / Business Name" required value={formData.businessName} onChange={updateField} />

                        <fieldset>
                          <legend className="text-[10px] font-black uppercase tracking-widest text-[#11100d]/70 mb-3 ml-1">What are you looking for?</legend>
                          <div className="flex flex-wrap gap-3">
                            {serviceList.map((service) => {
                              const selected = formData.services.includes(service);
                              return (
                                <button
                                  key={service}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => toggleService(service)}
                                  className={`rounded-[10px] border px-5 py-3 text-sm font-bold transition-all shadow-sm ${
                                    selected
                                      ? "border-[#e08d57] bg-[#e08d57] text-white shadow-[0_4px_12px_rgba(224,141,87,0.3)]"
                                      : "border-white/60 bg-white/40 text-[#11100d]/60 hover:bg-white hover:text-[#11100d]"
                                  }`}
                                >
                                  {service}
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>

                        <CleanInput name="message" label="Brief Description" textarea required value={formData.message} onChange={updateField} />

                        <button type="submit" className="group mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-[12px] bg-[#11100d] px-8 text-sm font-black text-[#f5eee5] transition-all hover:bg-[#222] shadow-[0_8px_16px_rgba(17,16,13,0.15)] hover:shadow-[0_12px_24px_rgba(17,16,13,0.25)] hover:-translate-y-0.5">
                          Continue to booking
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-[#e08d57]" />
                        </button>
                      </form>
                    </motion.div>
                  ) : null}

                  {step === 2 ? (
                    <motion.div key="calendar" {...panelMotion} transition={{ duration: 0.35 }}>
                      <button type="button" onClick={handlePrev} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#11100d]/40 hover:text-[#11100d] transition-colors mb-6">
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
