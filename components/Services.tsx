"use client";

import { useState } from "react";
import { CornerRightDown } from "lucide-react";
import Image from "next/image";

const tabs = [
  {
    id: "01",
    title: "Choose",
    actionTitle: "Discover",
    description:
      "We analyze your workflows and identify where\nautomation creates the most value for your business.",
    imageClass:
      "https://framerusercontent.com/images/gb6dqmVVpchoV18EyxBIX5c2yrU.png?scale-down-to=512&width=1064&height=768", // placeholder
  },
  {
    id: "02",
    title: "Customize",
    actionTitle: "Build",
    description:
      "Custom automation designed for how you work,\neliminating repetitive tasks without disrupting.",
    imageClass:
      "https://framerusercontent.com/images/CDafpAJFtQbOD92OMLiiTjjPVRU.png?scale-down-to=512&width=1064&height=768",
  },
  {
    id: "03",
    title: "Send",
    actionTitle: "Deploy",
    description:
      "We handle installation, testing, and launch so\nyour systems work perfectly from day one.",
    imageClass:
      "https://framerusercontent.com/images/LBKnMROG8HBkFthEPXAy7RIQ8.png?scale-down-to=512&width=1064&height=768",
  },
  {
    id: "04",
    title: "Celebrate",
    actionTitle: "Optimize",
    description:
      "Ongoing training and support to ensure your\nautomation keeps delivering results over time.",
    imageClass:
      "https://framerusercontent.com/images/OX3H8eSRqaFBsMwnXROVH9bRFU.png?scale-down-to=512&width=1064&height=768",
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bg-vista-white w-full py-[80px] px-8 flex flex-col items-center">
      <div className="w-full max-w-[1072px] flex flex-col items-center xl:items-end gap-[64px]">
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center gap-[16px] w-full text-center">
          <div className="bg-dawn-pink/90 backdrop-blur-lg px-[12px] py-[6px] rounded-[8px]">
            <p className="font-sans font-medium text-[14px] leading-[21px] tracking-[-0.56px] text-graphite">
              Services
            </p>
          </div>

          <div className="flex flex-col items-center gap-[24px] max-w-[943px]">
            <h2 className="font-serif text-[40px] md:text-[56px] leading-[1.1] md:leading-[61.6px] tracking-[-3.36px] text-graphite">
              We handle <span className="text-squirrel">everything</span> so you
              don&apos;t have to.
            </h2>
            <p className="font-sans font-normal text-[16px] leading-[24px] tracking-[-0.64px] text-squirrel max-w-[534px] whitespace-pre-line">
              From creating your invitation to sending it and monitoring RSVPs
              we handle every step so you can focus on the joy of your event.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full flex flex-col lg:flex-row gap-[64px] items-start md:justify-end">
          {/* Left: Interactive List */}
          <div className="flex flex-col gap-[24px] w-full lg:w-auto justify-center">
            {tabs.map((tab, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={tab.id}
                  onMouseEnter={() => setActiveTab(index)}
                  onFocus={() => setActiveTab(index)}
                  className={`w-full lg:w-[560px] text-left rounded-[24px] transition-all duration-300 overflow-clip flex items-start gap-[12px] pb-[20px] pt-[16px] ${
                    isActive
                      ? "bg-merino pl-[32px] pr-[16px]"
                      : "hover:bg-merino/40 pl-[16px] pr-[16px]"
                  }`}
                >
                  <h2
                    className={`font-serif text-[40px] md:text-[56px] leading-[1.1] md:leading-[61.6px] tracking-[-3.36px] flex-1 transition-colors duration-300 ${
                      isActive ? "text-graphite" : "text-squirrel"
                    }`}
                  >
                    {tab.title}
                  </h2>
                  <div className="flex items-center pt-[8px] md:pt-[18px]">
                    <span
                      className={`font-sans font-medium text-[16px] leading-[24px] tracking-[-0.64px] transition-colors duration-300 ${
                        isActive ? "text-graphite" : "text-squirrel"
                      }`}
                    >
                      {tab.id}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Details */}
          <div className="flex flex-col justify-end gap-[32px] w-full min-w-[300px] lg:min-w-[448px]">
            {/* Using CSS Grid for overlapping crossfade items */}
            <div className="grid grid-cols-1 grid-rows-1 relative w-full lg:w-[448px]">
              {tabs.map((tab, index) => {
                const isActive = activeTab === index;
                return (
                  <div
                    key={tab.id}
                    className={`col-start-1 row-start-1 w-full flex flex-col gap-[24px] items-center overflow-clip transition-opacity duration-500 ease-in-out ${
                      isActive
                        ? "opacity-100 z-10 pointer-events-auto"
                        : "opacity-0 z-0 pointer-events-none delay-0"
                    }`}
                  >
                    <Image
                      src={tab.imageClass}
                      alt={tab.title}
                      width={448}
                      height={324}
                      className="rounded-[28px]"
                    />

                    <div className="w-full flex flex-col gap-[4px] items-start">
                      <p className="font-sans font-medium text-[20px] leading-[30px] tracking-[-1px] text-graphite">
                        {tab.actionTitle}
                      </p>
                      <p className="font-sans font-normal text-[16px] leading-[24px] tracking-[-0.64px] text-squirrel whitespace-pre-wrap m-0">
                        {tab.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="#"
              className="flex items-center gap-[4px] justify-start text-black font-sans font-medium text-[16px] leading-[24px] tracking-[-0.64px] w-fit hover:opacity-75 transition-opacity mt-auto"
            >
              <CornerRightDown className="w-[20px] h-[20px]" strokeWidth={2} />
              Book a free call
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
