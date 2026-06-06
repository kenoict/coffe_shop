import Header from "@/components/coffee/Header";
import HeroSection from "@/components/coffee/HeroSection";
import AboutSection from "@/components/coffee/AboutSection";
import MenuSection from "@/components/coffee/MenuSection";
import TestimonialsSection from "@/components/coffee/TestimonialsSection";
import SubscribeSection from "@/components/coffee/SubscribeSection";
import Footer from "@/components/coffee/Footer";

const Index = () => (
  <>
    <Header />
    <main>
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <TestimonialsSection />
      <SubscribeSection />
    </main>
    <Footer />
  </>
);

export default Index;
