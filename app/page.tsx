import { Hero } from "@/components/Hero";
import { WhoWeAre } from "@/components/WhoWeAre";
import Services from "@/components/Services";
import { HowWeWork } from "@/components/HowWeWork";
import { Templates } from "@/components/Templates";
import { Testimonial } from "@/components/Testimonial";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="bg-[#fcf6ef]">
        <WhoWeAre />
        <Services />
        <Testimonial />
      </div>
      <HowWeWork />
      <div className="bg-[#fcf6ef]">
        <Templates />
      </div>
    </main>
  );
}
