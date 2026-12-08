export const revalidate = 86400;
import PageHeading from "@/components/share/PageHeading";
import ContactPage from "@/features/contact/components/ContactPage";
import { ContactMetadata } from "@/features/contact/metadata/contactMetadata";

export const metadata = ContactMetadata;

function page() {
  return (
    <div className="py-16 2xl:py-32 p-1">
      <PageHeading
        title="Get in Touch with PANDEXA"
        subtitle="Stay connected with your alumni community. Whether you have questions, ideas, partnership opportunities, or wish to contribute to the development of PHS Andek-Ngie, we'd love to hear from you."
      />
      <ContactPage />
    </div>
  );
}

export default page;
