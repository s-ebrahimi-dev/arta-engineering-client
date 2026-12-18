import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";

import { Link, useParams } from "react-router";

import { Check, Copy, LoaderCircle, Send } from "lucide-react";

import { useTranslation } from "react-i18next";

import StatusToast from "../shared/StatusToast";
import type { StatusToastType } from "../shared/StatusToast";

import { ContactInquiryApiError } from "../../features/contact-inquiries/api/contact-inquiry.api";

import type {
  CreateContactInquiryInput,
  ContactInquirySubmissionData,
} from "../../features/contact-inquiries/types";
import {
  getContactInquiryRepository,
  isDemoContactInquiryMode,
} from "../../features/contact-inquiries/repositories/contact-inquiry-repository.factory";
const PENDING_IDEMPOTENCY_STORAGE_KEY = "arta:contact-inquiry:pending";

interface StoredIdempotencyData {
  fingerprint: string;
  idempotencyKey: string;
}

// Generate SHA-256 Fingerprint
async function createSubmissionFingerprint(
  input: Omit<CreateContactInquiryInput, "idempotencyKey">,
): Promise<string> {
  const normalizedInput = JSON.stringify(input);

  const encodedInput = new TextEncoder().encode(normalizedInput);

  const digest = await crypto.subtle.digest("SHA-256", encodedInput);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Read Existing Idempotency Key
function getStoredIdempotencyKey(fingerprint: string): string | null {
  try {
    const storedValue = sessionStorage.getItem(PENDING_IDEMPOTENCY_STORAGE_KEY);

    if (!storedValue) return null;

    const stored = JSON.parse(storedValue) as StoredIdempotencyData;

    const isValidKey =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        stored.idempotencyKey,
      );

    if (stored.fingerprint === fingerprint && isValidKey) {
      return stored.idempotencyKey;
    }
  } catch {
    return null;
  }

  return null;
}

// Save Idempotency Key
function saveIdempotencyKey(fingerprint: string, idempotencyKey: string): void {
  try {
    const storedData: StoredIdempotencyData = {
      fingerprint,
      idempotencyKey,
    };

    sessionStorage.setItem(
      PENDING_IDEMPOTENCY_STORAGE_KEY,
      JSON.stringify(storedData),
    );
  } catch {
    // In-memory fallback will be used.
  }
}

// Clear Idempotency Key After Successful Submission
function clearStoredIdempotencyKey(idempotencyKey: string): void {
  try {
    const storedValue = sessionStorage.getItem(PENDING_IDEMPOTENCY_STORAGE_KEY);

    if (!storedValue) return;

    const stored = JSON.parse(storedValue) as StoredIdempotencyData;

    if (stored.idempotencyKey === idempotencyKey) {
      sessionStorage.removeItem(PENDING_IDEMPOTENCY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors.
  }
}
interface ToastState {
  type: StatusToastType;
  title: string;
  message: string;
}

export default function ContactInquiryForm() {
  const { locale } = useParams();

  const currentLocale: "fa" | "en" = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submissionResult, setSubmissionResult] =
    useState<ContactInquirySubmissionData | null>(null);

  // Toast State
  const [toast, setToast] = useState<ToastState | null>(null);

  // Copy Feedback State
  const [copyStatus, setCopyStatus] = useState<"copied" | "error" | null>(null);

  // Toast Auto Dismiss
  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 5500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast]);

  // Copy Feedback Auto Dismiss
  useEffect(() => {
    if (!copyStatus) return;

    const timeoutId = window.setTimeout(() => {
      setCopyStatus(null);
    }, 3000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [copyStatus]);

  // Form Submission
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setToast(null);
    setIsSubmitting(true);

    try {
      const repository = getContactInquiryRepository();

      // Normalize Submission Input
      const submissionInput = {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        companyName: companyName.trim() || null,
        subject: subject.trim(),
        message: message.trim(),
        locale: currentLocale,
      };

      // Generate Idempotency Key
      let idempotencyKey: string;

      if (isDemoContactInquiryMode()) {
        // No persistent storage in Demo Mode.
        idempotencyKey = crypto.randomUUID();
      } else {
        const fingerprint = await createSubmissionFingerprint(submissionInput);

        const existingKey = getStoredIdempotencyKey(fingerprint);

        idempotencyKey = existingKey ?? crypto.randomUUID();

        if (!existingKey) {
          saveIdempotencyKey(fingerprint, idempotencyKey);
        }
      }

      // Submit Inquiry
      const result = await repository.create({
        ...submissionInput,
        idempotencyKey,
      });

      // Demo Mode
      if (result.mode === "demo") {
        setToast({
          type: "info",
          title: t("contactPage.form.toast.demoTitle"),
          message: t("contactPage.form.toast.demoMessage"),
        });

        return;
      }

      // API Mode
      setSubmissionResult(result.data);
      clearStoredIdempotencyKey(idempotencyKey);
      
      setToast({
        type: "success",
        title: t("contactPage.form.toast.successTitle"),
        message: t("contactPage.form.toast.successMessage", {
          trackingCode: result.data.trackingCode,
        }),
      });
    } catch (error) {
      const isRateLimited =
        error instanceof ContactInquiryApiError && error.status === 429;

      setToast({
        type: "error",
        title: t("contactPage.form.toast.errorTitle"),
        message: isRateLimited
          ? t("contactPage.form.toast.rateLimited")
          : t("contactPage.form.toast.errorMessage"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Copy Tracking Code
  const handleCopyTrackingCode = async () => {
    if (!submissionResult) return;

    try {
      await navigator.clipboard.writeText(submissionResult.trackingCode);

      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="contact-inquiry-form-title"
      className="
        bg-white
        py-20
        sm:py-24
        lg:py-28
      "
    >
      {/* Toast */}
      {toast && (
        <StatusToast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          closeLabel={t("contactPage.form.toast.close")}
          onClose={() => setToast(null)}
        />
      )}

      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* Successful Submission */}
        {submissionResult ? (
          <section
            role="status"
            aria-live="polite"
            aria-labelledby="contact-inquiry-confirmation-title"
            className="
              rounded-2xl
              border border-brand-light-gray
              bg-brand-off-white
              p-6
              shadow-sm
              sm:p-8 lg:p-10
            "
          >
            {/* Confirmation Icon */}
            <div
              className="
                grid size-14
                place-items-center
                rounded-xl
                bg-emerald-50
                text-emerald-600
              "
            >
              <Check size={28} aria-hidden="true" />
            </div>

            {/* Confirmation Heading */}
            <h2
              id="contact-inquiry-confirmation-title"
              className="
                mt-6
                text-2xl font-bold
                leading-[1.5]
                text-brand-navy
                sm:text-3xl
              "
            >
              {t("contactPage.form.confirmation.title")}
            </h2>

            <p
              className="
                mt-4
                text-sm leading-7
                text-brand-graphite
              "
            >
              {t("contactPage.form.confirmation.description")}
            </p>

            {/* Tracking Code */}
            <div
              className="
                mt-8 rounded-xl
                border border-brand-light-gray
                bg-white
                p-5
              "
            >
              <p className="text-xs font-medium text-brand-graphite">
                {t("contactPage.form.confirmation.trackingCode")}
              </p>

              <code
                dir="ltr"
                className="
                  mt-3 block
                  break-all
                  text-base font-bold
                  tracking-wide
                  text-brand-navy
                  sm:text-lg
                "
              >
                {submissionResult.trackingCode}
              </code>

              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopyTrackingCode}
                className="
                  mt-5 inline-flex min-h-10
                  items-center justify-center gap-2
                  rounded-lg
                  border border-brand-light-gray
                  px-4 py-2
                  text-sm font-semibold
                  text-brand-navy
                  transition-colors
                  hover:border-brand-copper
                  hover:text-brand-copper
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-brand-copper
                "
              >
                {copyStatus === "copied" ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    {t("contactPage.form.confirmation.copied")}
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    {t("contactPage.form.confirmation.copy")}
                  </>
                )}
              </button>

              {copyStatus === "error" && (
                <p role="alert" className="mt-3 text-xs text-red-600">
                  {t("contactPage.form.confirmation.copyError")}
                </p>
              )}
            </div>

            {/* Track Inquiry Link */}
            <Link
              to={`/${currentLocale}/track-inquiry`}
              className="
                mt-7 inline-flex min-h-12
                w-full
                items-center justify-center gap-3
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold
                text-white
                transition-colors duration-300
                hover:bg-brand-navy
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                sm:w-auto
                motion-reduce:transition-none
              "
            >
              {t("contactPage.form.confirmation.trackInquiry")}
            </Link>
          </section>
        ) : (
          /* Contact Inquiry Form */
          <form
            onSubmit={handleSubmit}
            className="
              rounded-2xl
              border border-brand-light-gray
              bg-brand-off-white
              p-6
              shadow-sm
              sm:p-8 lg:p-10
            "
          >
            {/* Form Heading */}
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-10 shrink-0 bg-brand-copper"
                />

                <p
                  className="
                    text-xs font-semibold
                    tracking-widest
                    text-brand-copper
                    sm:text-sm
                  "
                >
                  {t("contactPage.form.eyebrow")}
                </p>
              </div>

              {/* Title */}
              <h2
                id="contact-inquiry-form-title"
                className="
                  mt-5
                  text-2xl font-bold
                  leading-[1.5]
                  text-brand-navy
                  sm:text-3xl
                "
              >
                {t("contactPage.form.title")}
              </h2>

              {/* Description */}
              <p
                className="
                  mt-4
                  text-sm leading-7
                  text-brand-graphite
                "
              >
                {t("contactPage.form.description")}
              </p>
            </div>

            {/* Form Fields */}
            <div className="mt-8 space-y-6">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="contact-full-name"
                  className="
                    text-sm font-semibold
                    text-brand-navy
                  "
                >
                  {t("contactPage.form.fields.fullName")}
                </label>

                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={150}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder={t("contactPage.form.placeholders.fullName")}
                  className="
                    mt-2 min-h-12 w-full
                    rounded-lg
                    border border-brand-light-gray
                    bg-white
                    px-4 py-3
                    text-sm text-brand-graphite
                    outline-none
                    transition-colors
                    placeholder:text-brand-graphite/50
                    focus:border-brand-copper
                    focus:ring-2
                    focus:ring-brand-copper/10
                  "
                />
              </div>

              {/* Email and Company */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="
                      text-sm font-semibold
                      text-brand-navy
                    "
                  >
                    {t("contactPage.form.fields.email")}
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t("contactPage.form.placeholders.email")}
                    className="
                      mt-2 min-h-12 w-full
                      rounded-lg
                      border border-brand-light-gray
                      bg-white
                      px-4 py-3
                      text-sm text-brand-graphite
                      outline-none
                      transition-colors
                      placeholder:text-brand-graphite/50
                      focus:border-brand-copper
                      focus:ring-2
                      focus:ring-brand-copper/10
                    "
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="contact-company-name"
                    className="
                      text-sm font-semibold
                      text-brand-navy
                    "
                  >
                    {t("contactPage.form.fields.companyName")}
                  </label>

                  <input
                    id="contact-company-name"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    maxLength={150}
                    value={companyName}
                    onChange={(event) => setCompanyName(event.target.value)}
                    placeholder={t("contactPage.form.placeholders.companyName")}
                    className="
                      mt-2 min-h-12 w-full
                      rounded-lg
                      border border-brand-light-gray
                      bg-white
                      px-4 py-3
                      text-sm text-brand-graphite
                      outline-none
                      transition-colors
                      placeholder:text-brand-graphite/50
                      focus:border-brand-copper
                      focus:ring-2
                      focus:ring-brand-copper/10
                    "
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="
                    text-sm font-semibold
                    text-brand-navy
                  "
                >
                  {t("contactPage.form.fields.subject")}
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={180}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder={t("contactPage.form.placeholders.subject")}
                  className="
                    mt-2 min-h-12 w-full
                    rounded-lg
                    border border-brand-light-gray
                    bg-white
                    px-4 py-3
                    text-sm text-brand-graphite
                    outline-none
                    transition-colors
                    placeholder:text-brand-graphite/50
                    focus:border-brand-copper
                    focus:ring-2
                    focus:ring-brand-copper/10
                  "
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="
                    text-sm font-semibold
                    text-brand-navy
                  "
                >
                  {t("contactPage.form.fields.message")}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={10000}
                  rows={6}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t("contactPage.form.placeholders.message")}
                  className="
                    mt-2 w-full
                    resize-y
                    rounded-lg
                    border border-brand-light-gray
                    bg-white
                    px-4 py-3
                    text-sm leading-7
                    text-brand-graphite
                    outline-none
                    transition-colors
                    placeholder:text-brand-graphite/50
                    focus:border-brand-copper
                    focus:ring-2
                    focus:ring-brand-copper/10
                  "
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  inline-flex min-h-12
                  w-full sm:w-auto
                  items-center justify-center gap-3
                  rounded-lg
                  bg-brand-copper
                  px-7 py-3
                  text-sm font-semibold
                  text-white
                  transition-colors duration-300
                  hover:bg-brand-navy
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-brand-copper
                  motion-reduce:transition-none
                "
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />

                    {t("contactPage.form.submitting")}
                  </>
                ) : (
                  <>
                    <Send size={17} aria-hidden="true" />

                    {t("contactPage.form.submit")}
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
