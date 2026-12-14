import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { PainPoints } from "@/components/sections/PainPoints";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { LocalReviews } from "@/components/sections/LocalReviews";
import { FinalCta } from "@/components/sections/FinalCta";
import { QuickFaq } from "@/components/sections/QuickFaq";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PainPoints />
      <Process />
      <Team />
      <LocalReviews />
      <FinalCta />
      <QuickFaq />
    </>
  );
}
