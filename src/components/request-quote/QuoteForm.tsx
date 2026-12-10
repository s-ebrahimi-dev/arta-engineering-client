import { useState } from "react";

import { useTranslation } from "react-i18next";

import ContactInformation from "./ContactInformation";
import CompanyInformation from "./CompanyInformation";

import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";
import { useSearchParams } from "react-router";

import { featuredProducts } from "../../features/products/data/featured-products";

import ProductRequirements from "./ProductRequirements";
import TechnicalRequirements from "./TechnicalRequirements";
interface QuoteFormProps {
  locale: string;
}

const initialFormData: QuoteFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",

  companyName: "",
  country: "",
  jobTitle: "",

  productSlug: "",
  quantity: "",
  requestType: "",
  technicalRequirements: "",
  attachment: null,
};
export default function QuoteForm({ locale }: QuoteFormProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
  const [searchParams] = useSearchParams();

  const requestedProduct = searchParams.get("product") ?? "";

  const validProductSlug = featuredProducts.some(
    (product) => product.slug === requestedProduct,
  )
    ? requestedProduct
    : "";

  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    ...initialFormData,
    productSlug: validProductSlug,
  }));

  const handleFieldChange: QuoteFieldChangeHandler = (field, value) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));
  };
  const handleAttachmentChange = (file: File | null) => {
    setFormData((previousData) => ({
      ...previousData,
      attachment: file,
    }));
  };
  return (
    <section
      aria-labelledby="quote-form-title"
      className="
        bg-brand-off-white
        py-12 sm:py-16 lg:py-20
      "
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div
          className="
            rounded-2xl
            border border-brand-light-gray
            bg-white
            p-6
            shadow-sm
            sm:p-8 lg:p-10
          "
        >
          {/* Form Heading */}
          <div>
            <h2
              id="quote-form-title"
              className="
                text-2xl font-bold
                text-brand-navy
                sm:text-3xl
              "
            >
              {t("quotePage.formTitle")}
            </h2>

            <p className="mt-3 text-sm leading-7 text-brand-graphite">
              {t("quotePage.formDescription")}
            </p>

            <p className="mt-3 text-xs text-brand-graphite/70">
              {t("quotePage.requiredNote")}
            </p>
          </div>

          {/* Form Sections */}
          <div className="mt-10 space-y-10">
            <ContactInformation
              locale={currentLocale}
              values={{
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
              }}
              onFieldChange={handleFieldChange}
            />

            <div className="border-t border-brand-light-gray" />

            <CompanyInformation
              locale={currentLocale}
              values={{
                companyName: formData.companyName,
                country: formData.country,
                jobTitle: formData.jobTitle,
              }}
              onFieldChange={handleFieldChange}
            />
            <div className="border-t border-brand-light-gray" />

            <ProductRequirements
              locale={currentLocale}
              values={{
                productSlug: formData.productSlug,
                quantity: formData.quantity,
                requestType: formData.requestType,
              }}
              onFieldChange={handleFieldChange}
            />
            <div className="border-t border-brand-light-gray" />

            <TechnicalRequirements
              locale={currentLocale}
              values={{
                technicalRequirements: formData.technicalRequirements,
              }}
              attachment={formData.attachment}
              onFieldChange={handleFieldChange}
              onAttachmentChange={handleAttachmentChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
