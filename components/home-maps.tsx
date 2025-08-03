"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HomeMapDisplay = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full relative rounded-sm">
      <Link href="/explore" className="group block relative w-full h-full">
        {/* wrapper: only shows on hover */}
        <div className="absolute inset-0 bg-black/35 rounded-sm hidden group-hover:block transition duration-300" />

        {/* Call-to-action button */}
        <div className="absolute right-[40%] top-[50%] bg-background px-7 py-1 rounded-2xl text-sm text-blue-600 font-bold hover:text-blue-400 cursor-pointer">
          Explore destinations
        </div>

        {/* Background image */}
        {resolvedTheme === "light" ? (
          <Image
            src="/images/mapLight.png"
            alt="map"
            width="0"
            height="0"
            sizes="100vw"
            className="w-full h-auto object-cover"
          />
        ) : (
          <Image
            src="/images/mapNight.png"
            alt="map"
            width="0"
            height="0"
            sizes="100vw"
            className="w-full h-auto object-cover"
          />
        )}
      </Link>
    </div>
  );
};

export default HomeMapDisplay;
