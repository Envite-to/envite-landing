import Image from "next/image";

export function Templates() {
  return (
    <section className="flex flex-col items-center w-full px-[424px] py-[80px] max-[1920px]:px-40 max-xl:px-8 max-md:px-4 max-md:py-16 overflow-hidden">
      <div className="flex flex-col gap-12 items-center justify-center w-full max-w-[1072px]">
        {/* Header */}
        <div className="flex flex-col gap-4 items-center justify-center w-full text-center">
          <div className="bg-[#efe7dd] backdrop-blur-md flex items-center justify-center px-3 py-1.5 rounded-lg">
            <span className="font-geistSans font-medium text-[#2b180a] text-[14px] leading-[21px] tracking-[-0.56px]">
              Templates
            </span>
          </div>

          <div className="flex flex-col gap-6 items-center justify-center w-full">
            <h2 className="font-halant text-[56px] leading-[1.1] tracking-[-3.36px] max-md:text-[36px] max-md:tracking-[-1px]">
              <span className="text-[#2b180a]">Not your </span>
              <span className="text-[#94877c]">typical</span>
              <span className="text-[#2b180a]"> Invitations.</span>
            </h2>

            <p className="font-geistSans font-normal text-[#94877c] text-[16px] leading-[24px] tracking-[-0.64px] max-w-[420px]">
              We don’t overwhelm you with endless options. Our two curated
              templates are fully customizable.
            </p>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center relative w-full">
          {/* Card 1 */}
          <div className="flex flex-col items-center justify-center flex-1 py-[160px] px-8 relative rounded-[28px] overflow-hidden h-[380px] w-full">
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="https://framerusercontent.com/images/EhBnCieO0c1Ukwm8ddezSzvlwPc.png?scale-down-to=512&width=1056&height=762"
                alt="Template 01 Background"
                fill
                className="object-cover"
              />
            </div>

            {/* Top Marquee Placeholder */}
            <div className="absolute top-6 left-0 right-0 overflow-hidden select-none pointer-events-none">
              <div className="flex gap-4 px-4 w-max animate-marquee">
                {/* Pills duplicated for infinite loop illusion */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="bg-[#f0e7dd]/30 backdrop-blur-md text-white text-[14px] leading-[21px] tracking-[-0.56px] font-medium font-geistSans px-3 py-1.5 rounded-lg shrink-0"
                  >
                    {i % 3 === 0
                      ? "Sell what's trendy"
                      : i % 3 === 1
                        ? "Unclear timelines"
                        : "Hidden costs"}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="font-geistSans font-normal text-white text-[50px] leading-[55px] text-center tracking-[-2.5px] z-10 relative mt-4 max-md:text-[40px] max-md:leading-[45px]">
              Template 01
            </h3>

            <div className="absolute bottom-6 left-[12%] right-[12%] text-center z-10">
              <p className="font-geistSans font-medium text-white/80 text-[16px] leading-[24px] tracking-[-0.64px]">
                Other agencies overwhelm you with buzzwords, take months to
                deliver, and leave you with tools you can't use.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center justify-center flex-1 py-[160px] px-8 relative rounded-[28px] overflow-hidden h-[380px] w-full">
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="https://framerusercontent.com/images/OX3H8eSRqaFBsMwnXROVH9bRFU.png?scale-down-to=512&width=1064&height=768"
                alt="Template 02 Background"
                fill
                className="object-cover"
              />
            </div>

            {/* Top Marquee Placeholder */}
            <div className="absolute top-6 left-0 right-0 overflow-hidden select-none pointer-events-none">
              <div
                className="flex gap-4 px-4 w-max animate-marquee direction-reverse"
                style={{ animationDirection: "reverse" }}
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className="bg-[#f0e7dd]/30 backdrop-blur-md text-white text-[14px] leading-[21px] tracking-[-0.56px] font-medium font-geistSans px-3 py-1.5 rounded-lg shrink-0"
                  >
                    {i % 4 === 0
                      ? "Build what matters"
                      : i % 4 === 1
                        ? "Done with you"
                        : i % 4 === 2
                          ? "Transparent process"
                          : "Real results"}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="font-halant font-normal text-white text-[56px] leading-[61.6px] text-center tracking-[-3.36px] z-10 relative mt-4 max-md:text-[44px] max-md:leading-[48px]">
              Template 02
            </h3>

            <div className="absolute bottom-6 left-[12%] right-[12%] text-center z-10">
              <p className="font-geistSans font-medium text-white/80 text-[16px] leading-[24px] tracking-[-0.64px]">
                At Claura, we use simple language, deliver results in weeks, and
                build systems that work from day one.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
