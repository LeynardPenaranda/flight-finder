"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

const HomeBanner = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return (
    <>
      {resolvedTheme === "light" ? (
        <Image
          src="/images/airplaneBanner.png"
          alt="airplanebanner"
          width="0"
          height="0"
          sizes="100"
          className="w-full"
        />
      ) : (
        <Image
          src="/images/airplaneBannerDark.png"
          alt="airplanebanner"
          width="0"
          height="0"
          sizes="100"
          className="w-full"
        />
      )}
    </>
  );
};

export default HomeBanner;
