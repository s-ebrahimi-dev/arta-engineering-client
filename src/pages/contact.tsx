import { useParams } from "react-router";
import ContactHero from "../components/contact/ContactHero";
import InquiryOptions from "../components/contact/InquiryOptions";
import FinalCTA from "../components/home/FinalCTA";
import ContactInquiryForm from "../components/contact-inquiries/ContactInquiryForm";
import PageMetadata from "../components/seo/PageMetadata";

export default function ContactPage() {
  const { locale } = useParams();
  const currentLocale = locale === "en" ? "en" : "fa";

  const seoTitle =
    currentLocale === "en"
      ? "Contact Arta Engineering | Industrial Equipment Inquiries"
      : "تماس با آرتا انجینیرینگ | ارتباط و درخواست تجهیزات صنعتی";

  const seoDescription =
    currentLocale === "en"
      ? "Get in touch with Arta Engineering for industrial equipment inquiries, engineering solutions and project-related requests. Send us your inquiry through our contact form."
      : "برای دریافت اطلاعات درباره تجهیزات صنعتی، راهکارهای مهندسی و خدمات پروژه‌ای با آرتا انجینیرینگ در ارتباط باشید و درخواست خود را از طریق فرم تماس ارسال کنید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />

      <main>
        <ContactHero />
        <InquiryOptions />
        <ContactInquiryForm />
        <FinalCTA />
      </main>
    </>
  );
}
