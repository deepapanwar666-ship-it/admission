"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { TurnstileWidget } from "./TurnstileWidget";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const BROCHURE_UNIVERSITY_TAB = "SEO";

const brochureFormSchema = z.object({
  name: z.string().min(2, "Enter your full name").max(80),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s().+-]/g, ""))
    .pipe(
      z.string().regex(/^(?:91)?[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")
    ),
  email: z
    .string()
    .email("Enter a valid email")
    .optional()
    .or(z.literal(""))
    .transform((v) => v ?? ""),
  course: z.string().min(2, "Tell us your interested course").max(120),
});

type BrochureFormValues = z.infer<typeof brochureFormSchema>;

type Props = {
  pdfUrl: string;
  pdfLabel?: string;
  pdfDownloadSlug?: string;
  sourceTitle: string;
};

export function BrochureDownloadForm({ pdfUrl, pdfLabel, pdfDownloadSlug, sourceTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BrochureFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(brochureFormSchema) as any,
    defaultValues: { name: "", phone: "", email: "", course: "" },
  });

  const onSubmit = async (values: BrochureFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          email: values.email || "",
          state: "",
          program: values.course,
          university: BROCHURE_UNIVERSITY_TAB,
          consent: true,
          programLevel: "",
          specializationRequested: false,
          cfTurnstileToken: turnstileToken ?? "",
          ...(pdfDownloadSlug ? { downloadSlug: pdfDownloadSlug } : {}),
        }),
      });
      if (!res.ok) throw new Error("Failed to submit");

      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead", {
          content_category: values.course,
          content_name: sourceTitle,
        });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          program: values.course,
          university: BROCHURE_UNIVERSITY_TAB,
        });
      }

      const data = (await res.json()) as {
        ok?: boolean;
        downloadToken?: string;
      };

      if (pdfDownloadSlug) {
        if (!data.downloadToken) throw new Error("Download authorization failed");
        const downloadRes = await fetch(
          `/api/blog-pdf/${encodeURIComponent(pdfDownloadSlug)}?token=${encodeURIComponent(data.downloadToken)}`,
          { cache: "no-store" }
        );
        if (!downloadRes.ok) throw new Error("PDF download failed");

        const blob = await downloadRes.blob();
const objectUrl = URL.createObjectURL(blob);
const link = document.createElement("a");
link.href = objectUrl;

const contentDisposition = downloadRes.headers.get("Content-Disposition");

let filename = "Admission_Desk_Document.pdf";

if (contentDisposition) {
  const match = contentDisposition.match(/filename="([^"]+)"/);

  if (match?.[1]) {
    filename = match[1];
  }
}

link.download = filename;

document.body.appendChild(link);
link.click();
link.remove();
URL.revokeObjectURL(objectUrl);
} else {
  const link = document.createElement("a");
  link.href = pdfUrl;
  link.download = "";
  document.body.appendChild(link);
  link.click();
  link.remove();
}
      reset();
      setTurnstileToken(null);
      setOpen(false);
    } catch {
      setServerError("Something went wrong. Please try again in a moment.");
    }
  };

  return (
    <>
      <button
        type="button"
        className="btn-primary mt-5 inline-flex"
        onClick={() => setOpen(true)}
      >
        {pdfLabel ?? "Download PDF"}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[color:var(--forest-ink)]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brochure-form-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-md max-h-[90vh] flex flex-col bg-[color:var(--cream)] rounded-2xl border border-[color:var(--rule-soft)] shadow-[0_1px_1px_rgba(8,36,32,0.06),0_12px_48px_-12px_rgba(8,36,32,0.3)]">
            <div className="flex items-center justify-between px-5 py-3 rounded-t-2xl bg-[color:var(--forest-deep)] text-[color:var(--gold-soft)] text-xs font-semibold tracking-[0.12em] uppercase flex-none">
              <span>Get your free brochure</span>
              <button
                type="button"
                aria-label="Close"
                className="ml-3 w-7 h-7 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-lg leading-none flex-none"
                onClick={() => setOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-5 sm:p-6">
              <h3
                id="brochure-form-title"
                className="font-display text-xl leading-tight text-[color:var(--forest-deep)]"
              >
                Share your details to download
              </h3>
              <p className="mt-1.5 text-sm text-[color:var(--ink-soft)] leading-relaxed">
                The PDF will download right after you submit.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-4 space-y-4"
                noValidate
              >
                <div>
                  <label htmlFor="brochure-name" className="field-label">
                    Full name
                  </label>
                  <input
                    id="brochure-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Aanya Kapoor"
                    className="field-input"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="field-error">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="brochure-phone" className="field-label">
                    Phone (WhatsApp)
                  </label>
                  <input
                    id="brochure-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+91 90000 00000"
                    className="field-input"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="field-error">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="brochure-email" className="field-label">
                    Email ID
                  </label>
                  <input
                    id="brochure-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    className="field-input"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="field-error">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="brochure-course" className="field-label">
                    Interested course
                  </label>
                  <input
                    id="brochure-course"
                    type="text"
                    placeholder="e.g. MBA, B.Tech CSE"
                    className="field-input"
                    {...register("course")}
                  />
                  {errors.course && (
                    <p className="field-error">{errors.course.message}</p>
                  )}
                </div>

                <TurnstileWidget
                  onToken={setTurnstileToken}
                  onExpire={() => setTurnstileToken(null)}
                />

                {serverError && <p className="field-error">{serverError}</p>}

                <button
                  type="submit"
                  className="btn-primary w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Download PDF"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
