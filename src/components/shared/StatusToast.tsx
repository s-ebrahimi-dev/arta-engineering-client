import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type StatusToastType = "error" | "success" | "info";

interface StatusToastProps {
  type: StatusToastType;
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
}

const toastStyles = {
  error: {
    container: "bg-red-50 text-red-600",
    title: "text-red-700",
    progress: "bg-red-500",
    role: "alert",
  },
  success: {
    container: "bg-emerald-50 text-emerald-600",
    title: "text-emerald-700",
    progress: "bg-emerald-500",
    role: "status",
  },
  info: {
    container: "bg-blue-50 text-blue-600",
    title: "text-blue-700",
    progress: "bg-blue-500",
    role: "status",
  },
} as const;

const toastIcons = {
  error: AlertCircle,
  success: CheckCircle2,
  info: Info,
};

export default function StatusToast({
  type,
  title,
  message,
  closeLabel,
  onClose,
}: StatusToastProps) {
  const styles = toastStyles[type];
  const Icon = toastIcons[type];

  const isError = type === "error";

  return (
    <div
      role={styles.role}
      aria-live={isError ? "assertive" : "polite"}
      className="
        arta-status-toast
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
            ${styles.container}
          `}
        >
          <Icon size={23} aria-hidden="true" />
        </span>

        {/* Toast Content */}
        <div className="min-w-0 flex-1">
          <h3
            className={`
              text-sm font-bold
              ${styles.title}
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
            arta-status-toast-progress
            h-full w-full
            ${styles.progress}
          `}
        />
      </div>
    </div>
  );
}
