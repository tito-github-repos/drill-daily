import ClassTypesSection from "@/app/components/home/ClassTypesSection";
import CoursesOffered from "@/app/components/home/CoursesOffered";
import Hero from "@/app/components/home/Hero";
import RegistrationForm from "@/app/components/home/RegistrationForm";
import WhyDoDailyExists from "@/app/components/home/WhyDoDailyExists";
import PromoPopup from "@/app/components/home/PromoPopup";
import AdmissionBanner from "@/app/components/home/AdmissionBanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coaching for Class X & XI and Competitive Exams",
  description:
    "Do Daily offers one-to-one and group coaching for Class X and XI and competitive exams, with expert tutors and online or offline classes.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <PromoPopup />
      <Hero />
      <WhyDoDailyExists />
      <CoursesOffered />
      <AdmissionBanner />
      <ClassTypesSection />
      <RegistrationForm />
    </main>
  );
}