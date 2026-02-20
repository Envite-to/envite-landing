import * as React from "react";
import { Marquee } from "./Marquee";
import Image from "next/image";

export function LogoGrid() {
  const logos = [
    {
      name: "Brand 1",
      image: "/images/brand/brand1.svg",
    },
    {
      name: "Brand 1",
      image: "/images/brand/brand2.svg",
    },
    {
      name: "Brand 1",
      image: "/images/brand/brand3.svg",
    },
    {
      name: "Brand 1",
      image: "/images/brand/brand4.svg",
    },
    {
      name: "Brand 1",
      image: "/images/brand/brand5.svg",
    },
  ];

  return (
    <div className="flex gap-24 items-center max-w-[1072px] relative w-full">
      <div className="flex flex-col items-start max-w-[163px] shrink-0 w-[163px]">
        <p className="font-sans text-squirrel text-[14px] leading-[21px] tracking-[-0.56px]">
          Brands we’ve work with <br />
          Our clients & Partners:
        </p>
      </div>

      <Marquee
        className="flex [--gap:4rem] items-center [--duration:20s]"
        pauseOnHover
      >
        {logos.map((logo, i) => (
          <img
            key={i}
            src={logo.image}
            alt={logo.name}
            className="h-auto w-auto max-h-[42px] object-contain shrink-0"
          />
        ))}
      </Marquee>
    </div>
  );
}
