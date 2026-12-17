"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Send,
  Sparkles,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bookingCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  contactFormSchema,
  engagementOptions,
  geographyOptions,
  industryOptions,
  serviceOptions,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validations";

type SubmitState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

const engagementParamMap: Record<string, (typeof engagementOptions)[number]> = {
  consultation: "Free Consultation",
  growth: "Done-for-You Growth",
  pilot: "30-Day Pilot",
  retainer: "Monthly Retainer",
  hybrid: "Performance Hybrid",
};

const engagementHints: Record<(typeof engagementOptions)[number], string> = {
  "Free Consultation": "20 minutes, no obligation: we find your quick wins",
  "Done-for-You Growth": "We run your website, SEO, content, social and more",
  "30-Day Pilot": "Outbound sales: fixed fee, real data in 30 days",
  "Monthly Retainer": "An ongoing outbound function",
  "Performance Hybrid": "Lower fixed fee plus a per-meeting or per-deal fee",
  "Not Sure Yet": "We'll recommend one on the call",
};

/**
 * Easy, one-tap questions come first and contact details come last: each
 * small answer makes finishing feel closer, so more visitors complete it.
 */
type StepId = "industry" | "geography" | "services" | "engagement" | "requirements" | "contact";

const steps: { id: StepId; question: string; helper: string; cheer: string }[] = [
  {
    id: "industry",
    question: "What kind of company are you?",
    helper: "Tap one. It takes about 60 seconds in total.",
    cheer: "Good start.",
  },
  {
    id: "geography",
    question: "Where are the buyers you want to reach?",
    helper: "We run outreach in their business hours.",
    cheer: "Nice, we cover that market.",
  },
  {
    id: "services",
    question: "Where do you need the most help?",
    helper: "Pick as many as you like.",
    cheer: "Halfway there.",
  },
  {
    id: "engagement",
    question: "How would you like to start?",
    helper: "Most businesses start with the free consultation.",
    cheer: "Almost done.",
  },
  {
    id: "requirements",
    question: "In a sentence or two: what do you sell, and to whom?",
    helper: "A rough answer is fine. We'll go deeper on the call.",
    cheer: "Last step.",
  },
  {
    id: "contact",
    question: "Where should we send your growth plan?",
    helper: "We reply within one business day.",
    cheer: "",
  },
];

const stepFields: Record<StepId, (keyof ContactFormInput)[]> = {
  industry: ["industry"],
  geography: ["geography"],
  services: ["services"],
  engagement: ["engagement"],
  requirements: ["requirements"],
  contact: ["fullName", "email", "company", "website", "designation"],
};

const fieldClass =
  "h-12 rounded-xl border-input bg-white px-3.5 text-[0.95rem] text-navy shadow-none placeholder:text-steel-600 focus-visible:border-electric focus-visible:ring-electric/20";

function FieldMessage({ id, error }: { id: string; error?: FieldError | { message?: string } }) {
  if (!error?.message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive">
      <CircleAlert aria-hidden="true" className="size-3.5" />
      {error.message}
    </p>
  );
}

function OptionCard({
  label,
  hint,
  index,
  selected,
  multi,
  recommended,
  onSelect,
}: {
  label: string;
  hint?: string;
  index: number;
  selected: boolean;
  multi?: boolean;
  recommended?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left transition duration-200",
        "hover:-translate-y-0.5 hover:border-electric/50 hover:shadow-[0_14px_30px_-20px_rgb(56_103_255/0.7)]",
        "focus-visible:ring-3 focus-visible:ring-electric/30 focus-visible:outline-none active:scale-[0.99]",
        selected ? "border-electric bg-electric/[0.06] shadow-[0_14px_30px_-20px_rgb(56_103_255/0.7)]" : "border-input",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition",
          selected ? "border-electric bg-electric text-white" : "border-border text-steel-600 group-hover:border-electric/50",
        )}
      >
        {selected ? <Check className="size-3.5" /> : index + 1}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.95rem] font-medium text-navy">{label}</span>
        {hint ? <span className="mt-0.5 block text-xs text-slate-ink">{hint}</span> : null}
      </span>
      {recommended ? (
        <span className="shrink-0 rounded-full bg-electric/10 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-electric-600 uppercase">
          Most popular
        </span>
      ) : null}
    </button>
  );
}

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [startedAt, setStartedAt] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [cheer, setCheer] = useState("");
  const reduceMotion = useReducedMotion();
  const advanceTimer = useRef<number | undefined>(undefined);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  // Visited routes stay mounted (hidden) after navigation, so several forms can share the DOM.
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    trigger,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      website: "",
      designation: "",
      industry: "",
      geography: "",
      engagement: "",
      services: [],
      requirements: "",
    },
  });

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;
  const progress = Math.round((stepIndex / steps.length) * 100);
  const values = useWatch({ control });
  const selectedServices = (values.services ?? []) as string[];

  useEffect(() => {
    const engagement = new URLSearchParams(window.location.search).get("engagement");
    const mapped = engagement ? engagementParamMap[engagement] : undefined;
    if (mapped) setValue("engagement", mapped);
    if (new URLSearchParams(window.location.search).get("service") === "personal") {
      setValue("services", ["Personal & Gift Websites"]);
    }
  }, [setValue]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const markStarted = useCallback(() => {
    setStartedAt((current) => current || Date.now());
  }, []);

  const goTo = useCallback(
    (next: number) => {
      window.clearTimeout(advanceTimer.current);
      setDirection(next > stepIndex ? 1 : -1);
      setCheer(next > stepIndex ? steps[stepIndex].cheer : "");
      setStepIndex(next);
      trackEvent("contact_form_step", { step: next + 1, step_id: steps[next].id });
      // Move focus to the new question for keyboard and screen-reader users.
      window.setTimeout(() => {
        const heading = headingRef.current;
        if (!heading) return;
        heading.focus({ preventScroll: true });
        // On phones the tapped option can sit far below the next question: bring it back into view.
        const formTop = heading.closest("form")?.getBoundingClientRect().top ?? 0;
        const headerOffset = 88;
        if (formTop < headerOffset) {
          window.scrollTo({
            top: window.scrollY + formTop - headerOffset,
            behavior: reduceMotion ? "auto" : "smooth",
          });
        }
      }, reduceMotion ? 0 : 260);
    },
    [reduceMotion, stepIndex],
  );

  const next = useCallback(async () => {
    const valid = await trigger(stepFields[step.id]);
    if (valid && !isLast) goTo(stepIndex + 1);
  }, [goTo, isLast, step.id, stepIndex, trigger]);

  function pickSingle(field: "industry" | "geography" | "engagement", value: string) {
    markStarted();
    setValue(field, value as never, { shouldDirty: true });
    window.clearTimeout(advanceTimer.current);
    // A short pause lets the visitor see their choice register before moving on.
    advanceTimer.current = window.setTimeout(() => goTo(stepIndex + 1), reduceMotion ? 0 : 280);
  }

  function toggleService(value: string) {
    markStarted();
    const nextServices = selectedServices.includes(value)
      ? selectedServices.filter((item) => item !== value)
      : [...selectedServices, value];
    setValue("services", nextServices as ContactFormInput["services"], { shouldDirty: true });
  }

  // Number keys pick an option on the tap-to-answer steps.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      const digit = Number(event.key);
      if (!Number.isInteger(digit) || digit < 1) return;
      const options =
        step.id === "industry"
          ? industryOptions
          : step.id === "geography"
            ? geographyOptions
            : step.id === "engagement"
              ? engagementOptions
              : step.id === "services"
                ? serviceOptions
                : null;
      const option = options?.[digit - 1];
      if (!option) return;
      if (step.id === "services") toggleService(option);
      else pickSingle(step.id as "industry" | "geography" | "engagement", option);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function onSubmit(formValues: ContactFormValues) {
    setSubmitState({ status: "idle" });
    const attribution = getAttribution();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formValues,
          companyFax: honeypotRef.current?.value ?? "",
          startedAt,
          attribution: attribution ?? undefined,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;
      if (!response.ok || !result?.ok) {
        let firstStep = -1;
        for (const [field, message] of Object.entries(result?.fieldErrors ?? {})) {
          if (field in contactFormSchema.shape) {
            setError(field as keyof ContactFormInput, { type: "server", message });
            const owner = steps.findIndex((s) => stepFields[s.id].includes(field as keyof ContactFormInput));
            if (owner >= 0 && (firstStep < 0 || owner < firstStep)) firstStep = owner;
          }
        }
        if (firstStep >= 0 && firstStep !== stepIndex) goTo(firstStep);
        setSubmitState({
          status: "error",
          message: result?.error ?? "Something went wrong while sending your enquiry. Please try again.",
        });
        return;
      }
      trackEvent("contact_form_submitted", { engagement: formValues.engagement || "unspecified" });
      reset();
      setStartedAt(0);
      setStepIndex(0);
      setSubmitState({ status: "success" });
    } catch {
      setSubmitState({
        status: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  if (submitState.status === "success") {
    return (
      <motion.div
        role="status"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-start gap-5 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 sm:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CircleCheck aria-hidden="true" className="size-6" />
        </span>
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-navy">Done. Your enquiry is in.</h3>
          <p className="mt-3 max-w-lg leading-relaxed text-slate-ink">
            We&apos;ll reply by email within one business day with first thoughts on your growth plan.
            Want to skip the wait? Grab a 20-minute slot now.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={bookingCta.href}
            className="inline-flex h-11 items-center rounded-full bg-electric px-5 text-sm font-medium text-white transition hover:bg-electric-400"
          >
            {bookingCta.label}
          </Link>
          <button
            type="button"
            onClick={() => setSubmitState({ status: "idle" })}
            className="inline-flex h-11 items-center rounded-full border border-navy/15 px-5 text-sm font-medium text-navy transition hover:border-electric/40"
          >
            Send another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const describedBy = (name: string) => (errors[name as keyof typeof errors] ? fid(`${name}-error`) : undefined);
  const slide = reduceMotion ? 0 : 40;

  return (
    <form
      onSubmit={(event) => {
        if (!isLast) {
          event.preventDefault();
          void next();
          return;
        }
        void handleSubmit(onSubmit)(event);
      }}
      onFocusCapture={markStarted}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-border bg-mist/40 p-4 sm:p-8"
      aria-label="Business enquiry form"
    >
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-medium text-slate-ink">
        <span>
          Question {stepIndex + 1} of {steps.length}
        </span>
        <AnimatePresence mode="wait">
          {cheer ? (
            <motion.span
              key={cheer + stepIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1.5 text-electric-600"
            >
              <Sparkles aria-hidden="true" className="size-3.5" />
              {cheer}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy/8"
        role="progressbar"
        aria-label="Form progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-electric to-electric-400"
          initial={false}
          animate={{ width: `${Math.max(progress, 4)}%` }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
        />
      </div>

      <div className="relative mt-8 min-h-[22rem]">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={step.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * slide }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -slide }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl font-semibold tracking-[-0.02em] text-balance text-navy outline-none sm:text-[1.7rem]"
            >
              {step.question}
            </h3>
            <p className="mt-2 text-sm text-slate-ink">{step.helper}</p>

            <div className="mt-6">
              {step.id === "industry" ? (
                <div role="radiogroup" aria-label={step.question} className="grid gap-2.5 sm:grid-cols-2">
                  {industryOptions.map((option, index) => (
                    <OptionCard
                      key={option}
                      label={option}
                      index={index}
                      selected={values.industry === option}
                      onSelect={() => pickSingle("industry", option)}
                    />
                  ))}
                </div>
              ) : null}

              {step.id === "geography" ? (
                <div role="radiogroup" aria-label={step.question} className="grid gap-2.5 sm:grid-cols-2">
                  {geographyOptions.map((option, index) => (
                    <OptionCard
                      key={option}
                      label={option}
                      index={index}
                      selected={values.geography === option}
                      onSelect={() => pickSingle("geography", option)}
                    />
                  ))}
                </div>
              ) : null}

              {step.id === "services" ? (
                <div role="group" aria-label={step.question} className="grid gap-2.5 sm:grid-cols-2">
                  {serviceOptions.map((option, index) => (
                    <OptionCard
                      key={option}
                      label={option}
                      index={index}
                      multi
                      selected={selectedServices.includes(option)}
                      onSelect={() => toggleService(option)}
                    />
                  ))}
                </div>
              ) : null}

              {step.id === "engagement" ? (
                <div role="radiogroup" aria-label={step.question} className="grid gap-2.5">
                  {engagementOptions.map((option, index) => (
                    <OptionCard
                      key={option}
                      label={option}
                      hint={engagementHints[option]}
                      index={index}
                      recommended={option === "Free Consultation"}
                      selected={values.engagement === option}
                      onSelect={() => pickSingle("engagement", option)}
                    />
                  ))}
                </div>
              ) : null}

              {step.id === "requirements" ? (
                <div>
                  <Label htmlFor={fid("requirements")} className="sr-only">
                    What you sell and who you want to reach
                  </Label>
                  <Textarea
                    id={fid("requirements")}
                    rows={5}
                    autoFocus
                    placeholder="e.g. We sell endpoint security to mid-market banks in the US and want 10 to 15 qualified meetings a month with CISOs."
                    className={cn(fieldClass, "min-h-36 py-3")}
                    aria-invalid={Boolean(errors.requirements)}
                    aria-describedby={describedBy("requirements")}
                    aria-required="true"
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                        event.preventDefault();
                        void next();
                      }
                    }}
                    {...register("requirements")}
                  />
                  <FieldMessage id={fid("requirements-error")} error={errors.requirements} />
                </div>
              ) : null}

              {step.id === "contact" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor={fid("fullName")} className="mb-2 text-navy">
                      Your name
                    </Label>
                    <Input id={fid("fullName")} autoFocus autoComplete="name" placeholder="Full name" className={fieldClass} aria-invalid={Boolean(errors.fullName)} aria-describedby={describedBy("fullName")} aria-required="true" {...register("fullName")} />
                    <FieldMessage id={fid("fullName-error")} error={errors.fullName} />
                  </div>
                  <div>
                    <Label htmlFor={fid("email")} className="mb-2 text-navy">
                      Work email
                    </Label>
                    <Input id={fid("email")} type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} aria-required="true" {...register("email")} />
                    <FieldMessage id={fid("email-error")} error={errors.email} />
                  </div>
                  <div>
                    <Label htmlFor={fid("company")} className="mb-2 text-navy">
                      Company
                    </Label>
                    <Input id={fid("company")} autoComplete="organization" placeholder="Company name" className={fieldClass} aria-invalid={Boolean(errors.company)} aria-describedby={describedBy("company")} aria-required="true" {...register("company")} />
                    <FieldMessage id={fid("company-error")} error={errors.company} />
                  </div>
                  <div>
                    <Label htmlFor={fid("website")} className="mb-2 text-navy">
                      Website <span className="font-normal text-steel-600">(optional)</span>
                    </Label>
                    <Input id={fid("website")} type="text" inputMode="url" autoComplete="url" placeholder="company.com" className={fieldClass} aria-invalid={Boolean(errors.website)} aria-describedby={describedBy("website")} {...register("website")} />
                    <FieldMessage id={fid("website-error")} error={errors.website} />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor={fid("designation")} className="mb-2 text-navy">
                      Your role <span className="font-normal text-steel-600">(optional)</span>
                    </Label>
                    <Input id={fid("designation")} autoComplete="organization-title" placeholder="e.g. Founder, Head of Sales" className={fieldClass} aria-invalid={Boolean(errors.designation)} aria-describedby={describedBy("designation")} {...register("designation")} />
                    <FieldMessage id={fid("designation-error")} error={errors.designation} />
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("companyFax")}>Company fax (leave blank)</label>
        <input ref={honeypotRef} id={fid("companyFax")} name="companyFax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {submitState.status === "error" ? (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <div>
            <p className="font-medium">{submitState.message}</p>
            <p className="mt-1 text-red-700/90">
              You can also{" "}
              <Link href={bookingCta.href} className="underline underline-offset-2">
                book a discovery call
              </Link>
              {siteConfig.businessEmail ? (
                <>
                  {" "}or email{" "}
                  <a href={`mailto:${siteConfig.businessEmail}`} className="underline underline-offset-2">
                    {siteConfig.businessEmail}
                  </a>
                </>
              ) : null}
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={() => goTo(stepIndex - 1)}
              className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-ink transition hover:text-navy"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back
            </button>
          ) : null}
          {isLast ? (
            <p className="max-w-xs text-xs leading-relaxed text-slate-ink">
              By sending, you agree RevEx may use these details to reply, as described in our{" "}
              <Link href="/privacy" className="text-electric-600 underline underline-offset-2 hover:text-navy">
                Privacy Policy
              </Link>
              .
            </p>
          ) : null}
        </div>

        {isLast ? (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-electric px-7 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgb(56_103_255/0.6)] transition hover:bg-electric-400 focus-visible:ring-3 focus-visible:ring-electric/50 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Get my growth plan
                <Send aria-hidden="true" className="size-4" />
              </>
            )}
          </button>
        ) : step.id === "services" || step.id === "requirements" ? (
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-7 text-sm font-medium text-white transition hover:bg-electric focus-visible:ring-3 focus-visible:ring-electric/50 focus-visible:outline-none"
          >
            Continue
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => goTo(stepIndex + 1)}
            className="inline-flex h-11 items-center gap-1.5 self-end rounded-full px-3 text-sm font-medium text-slate-ink transition hover:text-navy"
          >
            Skip
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
    </form>
  );
}
