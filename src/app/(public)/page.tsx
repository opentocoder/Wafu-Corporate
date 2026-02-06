import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Services } from "@/components/sections/Services";
import { NewsPreview } from "@/components/sections/NewsPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <Concept />
      <Services />
      <NewsPreview />
    </>
  );
}
