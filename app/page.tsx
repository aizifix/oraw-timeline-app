import { BetaBanner } from "@/app/components/BetaBanner";
import { Navbar } from "@/app/components/LandingNavbar";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { HowItWorks } from "@/app/components/HowItWorks";
import { Donate } from "@/app/components/Donate";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <BetaBanner />
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Donate />
      </main>
      <Footer />
    </>
  );
}
