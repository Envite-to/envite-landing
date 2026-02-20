import Image from "next/image";

// Placeholder image for the stats section background
const imgStats =
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop";

export function WhoWeAre() {
  return (
    <section className="flex flex-col items-center py-[80px] px-4 md:px-[64px] relative w-full">
      <div className="flex flex-col gap-[48px] items-center justify-center w-full max-w-[1072px] relative">
        {/* Top Content */}
        <div className="flex flex-col md:flex-row gap-[40px] items-end justify-between w-full">
          {/* Left Text */}
          <div className="flex flex-col gap-[20px] items-start w-full md:w-[610px] shrink-0">
            {/* Pill Label */}
            <div className="backdrop-blur-lg bg-dawn-pink flex items-center justify-center px-[12px] py-[6px] rounded-[8px]">
              <p className="font-sans font-medium text-graphite text-[14px] leading-[21px] tracking-[-0.56px]">
                Who we are
              </p>
            </div>
            {/* Headline */}
            <h2 className="font-serif text-graphite text-[56px] leading-[61.6px] tracking-[-3.36px] w-full">
              Your Story, Perfectly Invited
            </h2>
          </div>

          {/* Right Description */}
          <div className="w-full md:w-[422px] shrink-0">
            <p className="font-sans font-normal text-squirrel text-[16px] leading-[24px] tracking-[-0.64px]">
              We built this platform to celebrate your moments. We help you
              design invitations that reflect your story, send them instantly,
              and manage RSVPs easily without stress or unnecessary complexity.
            </p>
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="w-full relative rounded-[28px] overflow-hidden flex flex-col md:flex-row gap-[16px] px-[24px] md:px-[64px] py-[100px] items-center justify-center">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://framerusercontent.com/images/3jSoIlDJyMfLx6JTWfHwuwwhjSw.png?scale-down-to=1024&width=2144&height=730"
              alt="Stats Background"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Stat Card 1 */}
          <div className="backdrop-blur-md bg-white/30 flex flex-col gap-[16px] items-center justify-center p-[24px] rounded-[28px] w-full z-10">
            <h3 className="font-serif text-white text-[70px] leading-[77px] tracking-[-4.9px] text-center">
              1,500+
            </h3>
            <p className="font-sans text-white/90 text-[16px] leading-[24px] tracking-[-0.64px] text-center">
              Hours saved for clients monthly
            </p>
          </div>

          {/* Stat Card 2 */}
          <div className="backdrop-blur-md bg-white/30 flex flex-col gap-[16px] items-center justify-center p-[24px] rounded-[28px] w-full z-10">
            <h3 className="font-serif text-white text-[70px] leading-[77px] tracking-[-4.9px] text-center">
              35%
            </h3>
            <p className="font-sans text-white/90 text-[16px] leading-[24px] tracking-[-0.64px] text-center">
              Average reduction in manual work
            </p>
          </div>

          {/* Stat Card 3 */}
          <div className="backdrop-blur-md bg-white/30 flex flex-col gap-[16px] items-center justify-center p-[24px] rounded-[28px] w-full z-10">
            <h3 className="font-serif text-white text-[70px] leading-[77px] tracking-[-4.9px] text-center">
              45 days
            </h3>
            <p className="font-sans text-white/90 text-[16px] leading-[24px] tracking-[-0.64px] text-center">
              Average time to measurable ROI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
