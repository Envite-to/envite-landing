import { Button } from "./Button";
import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-[#F6F0E9] fixed top-0 left-0 right-0 z-50 h-[84px] flex items-center justify-center px-4 md:px-16">
      <div className="w-full max-w-[1200px] relative flex items-center justify-between h-full">
        {/* Left Side: Navigation Links */}
        <div className="flex-1 flex items-center gap-5">
          {["About", "Case Studies", "Templates"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase().replace(" ", "-")}`}
              className="text-graphite font-medium text-sm tracking-[-0.56px] leading-[21px] hover:text-graphite/80 transition-colors font-sans"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Link
            href="/"
            className="font-serif text-[32px] font-normal leading-[35.2px] tracking-[-1.6px] text-graphite"
          >
            Envite
          </Link>
        </div>

        {/* Right Side: Action Button */}
        <div className="flex-1 flex justify-end">
          <Button
            variant="primary"
            className="bg-graphite text-vista-white rounded-[12px] px-4 py-2! text-sm font-medium tracking-[-0.56px] hover:bg-graphite/90 h-auto"
          >
            Book a free call
          </Button>
        </div>
      </div>
    </nav>
  );
}
