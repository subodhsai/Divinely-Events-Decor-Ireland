"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, Check, Loader2 } from "lucide-react";
import { BUDGETS, PHOTOS, REFERRALS, SITE, type Pkg } from "@/lib/site";
import { Button, EASE, Lines, MaskImage, Reveal } from "./ui";

/**
 * Submission: identical contract to the live site's Netlify form
 * (form-name "wedding-inquiry", honeypot "bot-field", same field names).
 * Posts to SITE.formEndpoint. Success is only shown when the host accepted it.
 */

type Values = {
  name: string;
  partnerName: string;
  email: string;
  phone: string;
  weddingDate: string;
  ceremonyVenue: string;
  guestCount: string;
  receptionVenue: string;
  budget: string;
  howDidYouFindUs: string;
  message: string;
};

const EMPTY: Values = {
  name: "",
  partnerName: "",
  email: "",
  phone: "",
  weddingDate: "",
  ceremonyVenue: "",
  guestCount: "",
  receptionVenue: "",
  budget: "",
  howDidYouFindUs: "",
  message: "",
};

const STEPS = [
  { title: "About you", fields: ["name", "partnerName", "email", "phone"] },
  { title: "Your day", fields: ["weddingDate", "ceremonyVenue", "guestCount", "receptionVenue"] },
  { title: "Your vision", fields: ["budget", "howDidYouFindUs", "message"] },
] as const;

type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please tell us your first and last name";
  if (!v.email.trim()) e.email = "Please enter your email address";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email address doesn't look right";
  if (!v.message.trim()) e.message = "Please tell us a little about your plans";
  return e;
}

function Field({
  label,
  id,
  error,
  required,
  children,
  hint,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[0.8125rem] tracking-[0.02em] text-muted">
        {label}
        {required && (
          <span className="text-gold-deep" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm text-[#9b2c2c]">
          <AlertCircle size={14} strokeWidth={1.75} aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[0.8125rem] tracking-[0.02em] text-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label
            key={o}
            className="relative cursor-pointer select-none border border-charcoal/30 px-4 py-2.5 text-[0.9375rem] transition-colors duration-300 hover:border-charcoal has-[:checked]:border-charcoal has-[:checked]:bg-charcoal has-[:checked]:text-ivory has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="sr-only-input"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Enquiry() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [bot, setBot] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const prevStep = useRef(0);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  // Package buttons elsewhere on the page pre-fill the message
  useEffect(() => {
    const onPkg = (e: Event) => {
      const pkg = (e as CustomEvent<Pkg>).detail;
      const line = `I'm interested in ${pkg.name} (${pkg.prefix ? pkg.prefix + " " : ""}${pkg.price}).\n\n`;
      setV((p) => (p.message.trim() && !p.message.startsWith("I'm interested in ") ? p : { ...p, message: line }));
    };
    window.addEventListener("enquire:package", onPkg);
    return () => window.removeEventListener("enquire:package", onPkg);
  }, []);

  // Move focus to the step heading when the step changes (not on first paint)
  useEffect(() => {
    if (prevStep.current === step) return;
    prevStep.current = step;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const stepOf = (k: keyof Values) => STEPS.findIndex((s) => (s.fields as readonly string[]).includes(k));

  const focusFirstError = (errs: Errors) => {
    const first = (Object.keys(errs) as (keyof Values)[])[0];
    requestAnimationFrame(() => document.getElementById(id(first))?.focus());
  };

  const next = () => {
    const all = validate(v);
    const here = Object.fromEntries(
      Object.entries(all).filter(([k]) => stepOf(k as keyof Values) === step),
    ) as Errors;
    setErrors(here);
    if (Object.keys(here).length) return focusFirstError(here);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = (Object.keys(errs) as (keyof Values)[])[0];
      setStep(stepOf(first));
      return focusFirstError(errs);
    }

    setStatus("sending");
    try {
      const body = new URLSearchParams({
        "form-name": SITE.formName,
        "bot-field": bot,
        ...v,
      });
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const external = /^https?:\/\//.test(SITE.formEndpoint);
      // Netlify stamps every response it serves; a plain static host does not.
      // This stops us from claiming success when nothing is collecting the form.
      const accepted = res.ok && (external || res.headers.has("x-nf-request-id"));
      if (!accepted) throw new Error(`Form endpoint responded ${res.status}`);
      setStatus("success");
      setV(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const firstName = v.name.trim().split(/\s+/)[0];
  const last = step === STEPS.length - 1;

  return (
    <section id="enquire" aria-labelledby="enquire-title" className="relative bg-cream py-28 sm:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-x-6 gap-y-16">
          <div className="col-span-12 lg:col-span-5">
            <Lines
              className="display text-[clamp(2.8rem,5.6vw,5.4rem)] text-charcoal"
              lines={["Let’s Create", { t: "Something", italic: true }, { t: "Unforgettable.", italic: true }]}
            />
            <h2 id="enquire-title" className="sr-only">
              Let&rsquo;s Create Something Unforgettable.
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[26rem] text-muted">
                Tell us about your celebration. We&rsquo;d love to hear your vision and help bring it to life.
              </p>
            </Reveal>

            <MaskImage
              photo={PHOTOS.candelabra}
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="arch mt-14 hidden aspect-[4/5] w-[78%] lg:block"
              parallax={5}
              position="50% 25%"
            />
          </div>

          <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-7 lg:self-start xl:col-span-6 xl:col-start-7">
            <div className="relative bg-ivory px-6 py-10 ring-1 ring-hairline sm:px-12 sm:py-14">
              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div
                    key="done"
                    role="status"
                    className="py-10 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  >
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold text-gold-deep">
                      <Check size={24} strokeWidth={1.25} />
                    </span>
                    <h3 className="display mt-8 text-4xl text-charcoal">
                      Thank you{firstName ? `, ${firstName}` : ""}.
                    </h3>
                    <p className="mx-auto mt-4 max-w-sm text-muted">
                      Your enquiry has been sent. We will read it carefully and be in touch soon.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    name={SITE.formName}
                    method="POST"
                    noValidate
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Honeypot: real people never see or fill this */}
                    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label>
                        Leave this empty
                        <input tabIndex={-1} autoComplete="off" value={bot} onChange={(e) => setBot(e.target.value)} />
                      </label>
                    </div>

                    {/* Progress */}
                    <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Enquiry progress">
                      {STEPS.map((s, k) => (
                        <li key={s.title} aria-current={k === step ? "step" : undefined}>
                          <span className="block h-px w-full bg-charcoal/15">
                            <motion.span
                              className="block h-px origin-left bg-gold-deep"
                              initial={false}
                              animate={{ scaleX: k <= step ? 1 : 0 }}
                              transition={{ duration: 0.8, ease: EASE }}
                            />
                          </span>
                          <span
                            className={`mt-3 block text-[0.8125rem] transition-colors duration-500 ${
                              k === step ? "text-charcoal" : "text-muted/70"
                            }`}
                          >
                            <span className="display mr-1.5 text-gold-deep tabular-nums">{k + 1}</span>
                            {s.title}
                          </span>
                        </li>
                      ))}
                    </ol>

                    <h3
                      ref={headingRef}
                      tabIndex={-1}
                      className="display text-[2rem] text-charcoal outline-none sm:text-[2.4rem]"
                      aria-live="polite"
                    >
                      {STEPS[step].title}
                    </h3>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={step}
                        className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2"
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -28 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        {step === 0 && (
                          <>
                            <Field label="Your first and last name" id={id("name")} required error={errors.name}>
                              <input
                                id={id("name")}
                                name="name"
                                className="field"
                                autoComplete="name"
                                value={v.name}
                                onChange={set("name")}
                                aria-required
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? `${id("name")}-err` : undefined}
                              />
                            </Field>
                            <Field label="Partner's first and last name" id={id("partnerName")}>
                              <input
                                id={id("partnerName")}
                                name="partnerName"
                                className="field"
                                value={v.partnerName}
                                onChange={set("partnerName")}
                              />
                            </Field>
                            <Field label="Email" id={id("email")} required error={errors.email}>
                              <input
                                id={id("email")}
                                name="email"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                className="field"
                                value={v.email}
                                onChange={set("email")}
                                aria-required
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? `${id("email")}-err` : undefined}
                              />
                            </Field>
                            <Field label="Telephone" id={id("phone")}>
                              <input
                                id={id("phone")}
                                name="phone"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                className="field"
                                value={v.phone}
                                onChange={set("phone")}
                              />
                            </Field>
                          </>
                        )}

                        {step === 1 && (
                          <>
                            <Field label="Wedding date" id={id("weddingDate")}>
                              <input
                                id={id("weddingDate")}
                                name="weddingDate"
                                type="date"
                                className="field"
                                value={v.weddingDate}
                                onChange={set("weddingDate")}
                              />
                            </Field>
                            <Field label="Number of guests expected" id={id("guestCount")}>
                              <input
                                id={id("guestCount")}
                                name="guestCount"
                                type="number"
                                inputMode="numeric"
                                min={1}
                                className="field"
                                value={v.guestCount}
                                onChange={set("guestCount")}
                              />
                            </Field>
                            <div className="sm:col-span-2">
                              <Field label="Ceremony / Church venue" id={id("ceremonyVenue")}>
                                <input
                                  id={id("ceremonyVenue")}
                                  name="ceremonyVenue"
                                  className="field"
                                  value={v.ceremonyVenue}
                                  onChange={set("ceremonyVenue")}
                                />
                              </Field>
                            </div>
                            <div className="sm:col-span-2">
                              <Field label="Reception venue and address" id={id("receptionVenue")}>
                                <input
                                  id={id("receptionVenue")}
                                  name="receptionVenue"
                                  className="field"
                                  value={v.receptionVenue}
                                  onChange={set("receptionVenue")}
                                />
                              </Field>
                            </div>
                          </>
                        )}

                        {step === 2 && (
                          <>
                            <div className="sm:col-span-2">
                              <Choice
                                legend="Estimated budget"
                                name="budget"
                                options={BUDGETS}
                                value={v.budget}
                                onChange={(b) => setV((p) => ({ ...p, budget: b }))}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <Choice
                                legend="How did you find us?"
                                name="howDidYouFindUs"
                                options={REFERRALS}
                                value={v.howDidYouFindUs}
                                onChange={(b) => setV((p) => ({ ...p, howDidYouFindUs: b }))}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <Field
                                label="Tell us more about your wedding plans"
                                id={id("message")}
                                required
                                error={errors.message}
                              >
                                <textarea
                                  id={id("message")}
                                  name="message"
                                  rows={5}
                                  className="field resize-none"
                                  placeholder="Your vision, style preferences, anything that matters to you"
                                  value={v.message}
                                  onChange={set("message")}
                                  aria-required
                                  aria-invalid={!!errors.message}
                                  aria-describedby={errors.message ? `${id("message")}-err` : undefined}
                                />
                              </Field>
                            </div>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {status === "error" && (
                      <div
                        role="alert"
                        className="mt-8 flex gap-3 border border-[#9b2c2c]/40 bg-[#9b2c2c]/5 p-4 text-[0.9375rem] text-[#7d2222]"
                      >
                        <AlertCircle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden />
                        <p>
                          We couldn&rsquo;t send your enquiry just now, and nothing has been sent. Your answers are
                          still here. Please try again, or reach us directly on{" "}
                          <a className="underline" href={SITE.phoneHref}>
                            {SITE.phone}
                          </a>{" "}
                          or{" "}
                          <a className="underline" href={SITE.emailHref}>
                            {SITE.email}
                          </a>
                          .
                        </p>
                      </div>
                    )}

                    <div className="mt-10 flex flex-col-reverse items-stretch justify-between gap-5 sm:flex-row sm:items-center">
                      {step > 0 ? (
                        <button
                          type="button"
                          onClick={() => setStep((s) => s - 1)}
                          className="inline-flex items-center justify-center gap-2 self-start py-2 text-[0.9375rem] text-muted transition-colors hover:text-charcoal sm:self-auto"
                        >
                          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden /> Back
                        </button>
                      ) : (
                        <span />
                      )}

                      <Button type="submit" disabled={status === "sending"} arrow={!(status === "sending")}>
                        {status === "sending" ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 size={15} className="animate-spin" aria-hidden /> Sending
                          </span>
                        ) : last ? (
                          "Send it over"
                        ) : (
                          "Continue"
                        )}
                      </Button>
                    </div>

                    {last && (
                      <p className="mt-6 text-sm text-muted">
                        By sending this enquiry you agree to us using your details to reply, as described in our{" "}
                        <Link prefetch={false} href="/privacy" className="underline underline-offset-4 hover:text-charcoal">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
