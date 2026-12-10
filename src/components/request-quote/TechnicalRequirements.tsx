import { useRef, useState } from "react";

import type { ChangeEvent } from "react";

import { Paperclip, X } from "lucide-react";

import { useTranslation } from "react-i18next";

import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";

interface TechnicalRequirementsProps {
  locale: string;

  values: Pick<QuoteFormData, "technicalRequirements">;

  attachment: File | null;

  onFieldChange: QuoteFieldChangeHandler;

  onAttachmentChange: (file: File | null) => void;
}

const allowedExtensions = [
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "jpg",
  "jpeg",
  "png",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function TechnicalRequirements({
  locale,
  values,
  attachment,
  onFieldChange,
  onAttachmentChange,
}: TechnicalRequirementsProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileError, setFileError] = useState("");

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.currentTarget.files?.[0];

    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop()?.toLowerCase() ?? "";

    if (!allowedExtensions.includes(extension)) {
      setFileError(t("quotePage.invalidFileType"));
      onAttachmentChange(null);
      event.currentTarget.value = "";
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFileError(t("quotePage.fileTooLarge"));
      onAttachmentChange(null);
      event.currentTarget.value = "";
      return;
    }

    setFileError("");
    onAttachmentChange(selectedFile);
  }

  function handleRemoveFile() {
    onAttachmentChange(null);
    setFileError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <fieldset>
      <legend
        className="
          text-lg font-bold
          text-brand-navy
          sm:text-xl
        "
      >
        {t("quotePage.technicalSection")}
      </legend>

      <p className="mt-2 text-sm leading-7 text-brand-graphite">
        {t("quotePage.technicalSectionDescription")}
      </p>

      <div className="mt-6 space-y-7">
        {/* Technical Requirements */}
        <div>
          <label
            htmlFor="quote-technical-requirements"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.technicalRequirements")}

            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <textarea
            id="quote-technical-requirements"
            name="technicalRequirements"
            rows={6}
            maxLength={3000}
            dir="auto"
            value={values.technicalRequirements}
            onChange={(event) =>
              onFieldChange("technicalRequirements", event.target.value)
            }
            placeholder={t("quotePage.technicalRequirementsPlaceholder")}
            className="
              mt-2 min-h-36 w-full
              resize-y
              rounded-lg
              border border-brand-light-gray
              bg-brand-off-white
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

          <p className="mt-2 text-xs text-brand-graphite/60">
            {t("quotePage.technicalRequirementsHint")}
          </p>
        </div>

        {/* File Attachment */}
        <div>
          <div>
            <h3 className="text-sm font-semibold text-brand-navy">
              {t("quotePage.attachmentTitle")}

              <span className="ms-1 text-xs font-normal text-brand-graphite/60">
                ({t("quotePage.optional")})
              </span>
            </h3>

            <p className="mt-2 text-sm leading-7 text-brand-graphite">
              {t("quotePage.attachmentDescription")}
            </p>
          </div>

          <div className="mt-4">
            <input
              ref={fileInputRef}
              id="quote-attachment"
              name="attachment"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="peer sr-only"
            />

            <label
              htmlFor="quote-attachment"
              className="
                inline-flex min-h-11
                cursor-pointer
                items-center justify-center
                gap-2 rounded-lg
                border border-brand-copper
                bg-white
                px-5 py-3
                text-sm font-semibold
                text-brand-navy
                transition-colors
                hover:bg-brand-copper/5
               peer-focus-visible:outline-2
peer-focus-visible:outline-offset-4
peer-focus-visible:outline-brand-copper
              "
            >
              <Paperclip size={17} aria-hidden="true" />

              {t("quotePage.attachFile")}
            </label>
          </div>

          {/* Selected File */}
          {attachment && (
            <div
              className="
                mt-4 flex flex-wrap
                items-center justify-between
                gap-3 rounded-lg
                border border-brand-light-gray
                bg-brand-off-white
                px-4 py-3
              "
            >
              <div className="flex min-w-0 items-center gap-2">
                <Paperclip
                  size={17}
                  className="shrink-0 text-brand-copper"
                  aria-hidden="true"
                />

                <span
                  className="
                    truncate text-sm
                    text-brand-graphite
                  "
                >
                  {attachment.name}
                </span>
              </div>

              <button
                type="button"
                onClick={handleRemoveFile}
                className="
                  inline-flex shrink-0
                  items-center gap-1
                  text-xs font-semibold
                  text-red-600
                  transition-colors
                  hover:text-red-800
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                "
              >
                <X size={15} aria-hidden="true" />

                {t("quotePage.removeAttachment")}
              </button>
            </div>
          )}

          {/* File Validation Error */}
          {fileError && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {fileError}
            </p>
          )}

          <p
            className="
              mt-3 text-xs
              leading-6 text-brand-graphite/70
            "
          >
            {t("quotePage.attachmentSizeLimit")}
          </p>
        </div>
      </div>
    </fieldset>
  );
}
