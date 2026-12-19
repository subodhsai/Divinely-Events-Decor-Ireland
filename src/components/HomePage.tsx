import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Services from "@/components/Services";
import Packages from "@/components/Packages";
import Work from "@/components/Work";
import Testimonials from "@/components/Testimonials";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import SectionRouter from "@/components/SectionRouter";
import { Providers } from "@/components/ui";

export default function HomePage() {
  return (
    <Providers>
      <SectionRouter />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Services />
        <Packages />
        <Work />
        <Testimonials />
        <Enquiry />
      </main>
      <Footer />
    </Providers>
  );
}
