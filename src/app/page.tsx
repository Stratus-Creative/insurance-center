import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HomebuyerCTA from "@/components/HomebuyerCTA";
import About from "@/components/About";
import Carriers from "@/components/Carriers";
import QuoteForm from "@/components/QuoteForm";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { ContactModalProvider } from "@/components/ContactModalProvider";

export default function Home() {
  return (
    <ContactModalProvider>
      <main className="overflow-x-hidden">
        <Header />
        <Hero />
        <Services />
        <HomebuyerCTA />
        <About />
        <Carriers />
        <Testimonials />
        <QuoteForm />
        <Footer />
      </main>
    </ContactModalProvider>
  );
}
