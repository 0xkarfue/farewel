import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Memories } from "@/components/Memories";
import { Timeline } from "@/components/Timeline";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Hero/>
      <Memories />
      <Timeline />
      <CTA />
      <Footer />
    </div>
  );
}
