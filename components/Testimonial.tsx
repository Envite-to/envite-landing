import Image from "next/image";

export function Testimonial() {
  return (
    <div className="flex flex-col items-center px-[424px] py-[80px] w-full max-[1920px]:px-40 max-xl:px-8 max-md:px-4 max-md:py-10">
      <div className="flex relative justify-center items-start px-16 h-[430px] py-20 w-full max-w-[1072px] rounded-[28px] overflow-hidden max-md:p-8">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/testimonial-bg.png"
            alt="Testimonial Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="flex relative z-10 flex-col flex-1 gap-4 items-start min-h-px min-w-px">
          <div className="flex relative flex-col justify-center items-start w-12 h-12 shrink-0">
            <Image
              src="/images/quote.svg"
              alt="Quote Icon"
              width={48}
              height={48}
              className="opacity-100"
            />
          </div>

          <div className="relative w-full max-w-[850px] shrink-0 flex flex-col gap-6">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-halant text-[48px] font-normal leading-[1.1] tracking-[-2.88px] text-white max-md:text-[32px] max-md:tracking-[-1px]">
                From start to finish, they made the process simple and stress
                free. Our invitations looked amazing, and it saved us tons of
                time.
              </h2>
            </div>

            <div className="flex flex-col gap-0.5 justify-center items-start w-full">
              <p className="font-geistSans text-[20px] font-medium leading-[30px] tracking-[-1px] text-white">
                Dilani Senanayake
              </p>
              <p className="font-geistSans text-[16px] font-normal leading-[24px] tracking-[-0.64px] text-white/56">
                16th of January 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
