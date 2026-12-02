import { Hero, PurposeSection, MemberGraduationYear,MemberSection, GallerySection, TestimonialSection, BlogSection, SupportSection, LastCTA  } from "@/components/index";
import FAQSection from "@/features/faq/components/FAQSection";
import WhatsAppButton from "@/features/footer/components/WhatsAppButton";
import { HomeMetadata } from "@/features/home/metadata/homeMetadata";
export const metadata = HomeMetadata;
function MainPage() {
  return (
    <div className="  mt-24 2xl:mt-32 relative  ">
      <div className=" -translate-y-10">
        <Hero />
      </div>
      <PurposeSection />
      <MemberSection />
      {/* <MemberGraduationYear /> */}
      <GallerySection />
      <TestimonialSection />
      <BlogSection />
      <SupportSection />
      <FAQSection />
      <LastCTA />
      <WhatsAppButton />
    </div>
  );
}

export default MainPage;
