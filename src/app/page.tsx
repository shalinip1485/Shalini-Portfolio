import Image from "next/image";
import HeroPage from "./hero/page";
import Ribbon from "@/components/ui/Ribbon";
import FeaturedProjectsPage from "./featured-projects/page";
import MyToolboxPage from "./my-toolbox/page";
import HowItWorksPage from "./how-it-works/page";
import PersonalWorksPage from "./personal-works/page";
import TestimonialsPage from "./testimonials/page";
import FAQPage from "./faq/page";
import ContactLinkPage from "./contact-link/page";
import Thanks from "./thanks-section/page";
import CTASection from "./cta-section/page";
import Footer from "./Footer";
import BlogsPage from "./blogs/page";
export default function Home() {
  return (
    <div>
      
      <HeroPage />
      <Ribbon />
      <FeaturedProjectsPage />
      <MyToolboxPage />
      <Ribbon />
      <HowItWorksPage/>
      {/* <PersonalWorksPage /> */}
      {/* <TestimonialsPage /> */}
      {/* <FAQPage /> */}
      <ContactLinkPage />
      <BlogsPage />
      <Ribbon />
      <Thanks />
      <CTASection />
    </div>
  );
}
