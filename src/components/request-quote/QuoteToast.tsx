import { AlertCircle, CheckCircle2, X } from "lucide-react";

export type QuoteToastType = "error" | "success";

interface QuoteToastProps {
  type: QuoteToastType;
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
}

export default function QuoteToast({
  type,
  title,
  message,
  closeLabel,
  onClose,
}: QuoteToastProps) {
  const isError = type === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className="
        arta-quote-toast
        fixed end-4 top-24 sm:top-28
        z-[100]
        w-[calc(100%-2rem)]
        max-w-md
        overflow-hidden
        rounded-2xl
        border border-brand-light-gray
        bg-white
        shadow-[0_12px_40px_rgba(18,43,67,0.16)]
      "
    >
      <div className="flex items-start gap-3 p-4 sm:p-5">
        {/* Status Icon */}
        <span
          className={`
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            ${
              isError
                ? "bg-red-50 text-red-600"
                : "bg-emerald-50 text-emerald-600"
            }
          `}
        >
          {isError ? (
            <AlertCircle size={23} aria-hidden="true" />
          ) : (
            <CheckCircle2 size={23} aria-hidden="true" />
          )}
        </span>

        {/* Toast Content */}
        <div className="min-w-0 flex-1">
          <h3
            className={`
              text-sm font-bold
              ${isError ? "text-red-700" : "text-emerald-700"}
            `}
          >
            {title}
          </h3>

          <p
            className="
              mt-1.5
              text-sm leading-7
              text-brand-graphite
            "
          >
            {message}
          </p>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="
            inline-flex size-8 shrink-0
            items-center justify-center
            rounded-lg
            text-brand-graphite/50
            transition-colors
            hover:bg-brand-light-gray
            hover:text-brand-navy
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand-copper
          "
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Auto Dismiss Progress */}
      <div className="h-1 w-full bg-brand-light-gray/50">
        <div
          className={`
            arta-quote-toast-progress
            h-full w-full
            ${isError ? "bg-red-500" : "bg-emerald-500"}
          `}
        />
      </div>
    </div>
  );
}
