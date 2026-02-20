import Image from "next/image";
import { Button } from "./Button";
import { LogoGrid } from "./LogoGrid";

export function Hero() {
  return (
    <section className="bg-[#F6F0E9] text-graphite flex flex-col items-center pt-[160px] pb-[80px] px-4 md:px-[64px] gap-[64px] min-h-screen relative overflow-hidden">
      {/* Content Wrapper */}
      <div className="flex flex-col gap-[64px] items-center justify-center w-full max-w-7xl z-10">
        {/* Text Area */}
        <div className="flex flex-col gap-8 items-center text-center">
          {/* Badge / Rating */}
          <div className="flex flex-col gap-4 items-center text-center">
            <div className="flex flex-col items-center gap-[10px] animate-fade-in-up">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-4 h-4 text-graphite">
                    <Image src="/star.svg" alt="Star" width={16} height={16} />
                  </div>
                ))}
              </div>
              <span className="text-[#2B180A] font-medium text-[14px] leading-[21px] tracking-[-0.56px]">
                Celebrating 100+ special moments
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-serif font-normal text-[50px] md:text-[70px] leading-[1.1] text-graphite tracking-[-2px] md:tracking-[-4.9px] text-pretty">
              Where Every Invitation Feels Exclusive
            </h1>

            {/* Subheading */}
            <div className="flex flex-col items-center gap-1 text-squirrel font-normal text-[18px] md:text-[20px] font-sans tracking-[-1px] leading-normal max-w-2xl text-balance">
              <p>
                From cherished milestones to unforgettable, once in a lifetime
                events,
              </p>
              <p className="whitespace-pre-wrap">
                craft invitations that reflect your unique story.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-4">
            <Button
              variant="primary"
              size="lg"
              className="h-[48px] text-[16px] rounded-[12px]!"
            >
              Book a free call
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="h-[48px] text-[16px] group rounded-[12px]!"
            >
              How we work
              <span className="group-hover:translate-x-1 transition-transform inline-block">
                ▶
              </span>
            </Button>
          </div>
        </div>

        <div className="w-full max-w-[1072px] rounded-[32px] overflow-hidden relative shadow-2xl border border-white/20"></div>

        <div className="w-full pt-16">
          <LogoGrid />
        </div>
      </div>
    </section>
  );
}
