import Image from "next/image";
import Link from "next/link";

export function HowWeWork() {
  return (
    <section className="flex flex-col items-center w-full px-[424px] py-[120px] max-[1920px]:px-40 max-xl:px-8 max-md:px-4 max-md:py-16 bg-[#f6f0e9]">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-start justify-center w-full max-w-[1072px]">
        {/* Left Content */}
        <div className="flex flex-1 flex-col gap-6 items-start justify-center w-full">
          <div className="flex flex-col gap-4 items-start w-full">
            <div className="bg-[#efe7dd] backdrop-blur-md flex items-center justify-center px-3 py-1.5 rounded-lg">
              <span className="font-geistSans font-medium text-[#2b180a] text-sm tracking-[-0.56px]">
                How we work
              </span>
            </div>

            <h2 className="font-halant text-[56px] leading-[1.1] tracking-[-3.36px] text-[#2b180a] max-md:text-[36px] max-md:tracking-[-1px]">
              Getting you invitations{" "}
              <span className="text-[#94877c]">without</span> the complexity.
            </h2>

            <p className="font-geistSans font-normal text-[#94877c] text-base leading-6 tracking-[-0.64px] max-w-[480px]">
              From picking a template to sharing with guests, our three-step
              process keeps it simple, seamless, and stress-free.
            </p>
          </div>

          <Link
            href="#book-a-call"
            className="bg-[#2b180a] flex items-center justify-center px-5 py-2.5 rounded-xl hover:bg-[#2b180a]/90 transition-colors mt-2"
          >
            <span className="font-geistSans font-medium text-white text-base tracking-[-0.64px]">
              Book a free call
            </span>
          </Link>
        </div>

        {/* Right Content - Process Steps */}
        <div className="flex flex-col gap-12 items-start relative w-full lg:w-[504px] z-0">
          {/* Vertical connecting line */}
          <div className="absolute left-[27px] top-[40px] bottom-[40px] w-0 border-l-[3px] border-dashed border-[#efe7dd] -z-10 hidden md:block" />

          {/* Step 1 */}
          <div className="flex gap-6 md:gap-8 items-start relative w-full bg-white/0">
            <div className="bg-[#faf6f2] flex flex-col items-center justify-center p-2.5 rounded-full w-14 h-14 min-w-[56px] min-h-[56px] shrink-0 border-4 border-[#f6f0e9]">
              <span className="font-halant text-[#2b180a] text-[24px] tracking-[-0.96px] leading-[24px]">
                01
              </span>
            </div>
            <div className="flex flex-col gap-1.5 items-start pt-1">
              <div className="flex flex-wrap gap-3 items-center w-full">
                <h3 className="font-geistSans font-medium text-[#2b180a] text-[20px] tracking-[-1px] leading-[30px]">
                  Choose & Discover
                </h3>
                <div className="bg-[#efe7dd] backdrop-blur-md flex items-center justify-center px-2.5 py-1 rounded-lg">
                  <span className="font-geistSans font-medium text-[#2b180a] text-[12px] tracking-[-0.48px] leading-[18px]">
                    Day 1
                  </span>
                </div>
              </div>
              <p className="font-geistSans font-normal text-[#94877c] text-base leading-[24px] tracking-[-0.64px]">
                We help you pick the perfect template and understand your event
                needs, so every invitation matches your celebration.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-6 md:gap-8 items-start relative w-full bg-white/0">
            <div className="bg-[#faf6f2] flex flex-col items-center justify-center p-2.5 rounded-full w-14 h-14 min-w-[56px] min-h-[56px] shrink-0 border-4 border-[#f6f0e9]">
              <span className="font-halant text-[#2b180a] text-[24px] tracking-[-0.96px] leading-[24px]">
                02
              </span>
            </div>
            <div className="flex flex-col gap-1.5 items-start pt-1">
              <div className="flex flex-wrap gap-3 items-center w-full">
                <h3 className="font-geistSans font-medium text-[#2b180a] text-[20px] tracking-[-1px] leading-[30px]">
                  Customize & Send
                </h3>
                <div className="bg-[#efe7dd] backdrop-blur-md flex items-center justify-center px-2.5 py-1 rounded-lg">
                  <span className="font-geistSans font-medium text-[#2b180a] text-[12px] tracking-[-0.48px] leading-[18px]">
                    Day 2-4
                  </span>
                </div>
              </div>
              <p className="font-geistSans font-normal text-[#94877c] text-base leading-[24px] tracking-[-0.64px]">
                We personalize your invitation with your details, photos, and
                special touches then deliver it digitally to your guests.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-6 md:gap-8 items-start relative w-full bg-white/0">
            <div className="bg-[#faf6f2] flex flex-col items-center justify-center p-2.5 rounded-full w-14 h-14 min-w-[56px] min-h-[56px] shrink-0 border-4 border-[#f6f0e9]">
              <span className="font-halant text-[#2b180a] text-[24px] tracking-[-0.96px] leading-[24px]">
                03
              </span>
            </div>
            <div className="flex flex-col gap-1.5 items-start pt-1">
              <div className="flex flex-wrap gap-3 items-center w-full">
                <h3 className="font-geistSans font-medium text-[#2b180a] text-[20px] tracking-[-1px] leading-[30px]">
                  Track & Celebrate
                </h3>
                <div className="bg-[#efe7dd] backdrop-blur-md flex items-center justify-center px-2.5 py-1 rounded-lg">
                  <span className="font-geistSans font-medium text-[#2b180a] text-[12px] tracking-[-0.48px] leading-[18px]">
                    Ongoing
                  </span>
                </div>
              </div>
              <p className="font-geistSans font-normal text-[#94877c] text-base leading-[24px] tracking-[-0.64px]">
                We manage RSVPs and reminders, so you can focus on enjoying your
                event while everything runs smoothly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
