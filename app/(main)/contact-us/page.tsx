export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import ContactPage from "@/features/contact/components/ContactPage";
import { ContactMetadata } from "@/features/contact/metadata/contactMetadata";

export const metadata = ContactMetadata;

function page() {
  return (
    <div className="py-16 2xl:py-32 p-1">
      <PageHeading
        title="Let’s Build Something Great Together"
        subtitle="Have a construction or building project in mind? Get in touch with Ndicam Construction and let’s discuss how we can bring your vision to life from design and engineering to construction and finishing."
      />
      <ContactPage />
    </div>
  );
}

export default page;
