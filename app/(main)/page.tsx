import { Hero, MemberCard, PurposeSection } from "@/components/index";
import FAQSection from "@/features/faq/components/FAQSection";
import WhatsAppButton from "@/features/footer/components/WhatsAppButton";
import { HomeMetadata } from "@/features/home/metadata/homeMetadata";
import MemberSection from "@/features/members/components/MemberSection";
export const metadata = HomeMetadata;
function MainPage() {
  return (
    <div className="  mt-24 2xl:mt-32 relative  ">
      <div className=" -translate-y-10">
        <Hero />
      </div>
      <PurposeSection />
      <MemberSection />
      <FAQSection />
      <WhatsAppButton />
    </div>
  );
}

export default MainPage;
