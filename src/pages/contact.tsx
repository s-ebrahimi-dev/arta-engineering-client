import ContactHero from "../components/contact/ContactHero";
import InquiryOptions from "../components/contact/InquiryOptions";
import FinalCTA from "../components/home/FinalCTA";
import ContactInquiryForm from "../components/contact-inquiries/ContactInquiryForm";
export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <InquiryOptions />
      <ContactInquiryForm />
      <FinalCTA />
    </main>
  );
}