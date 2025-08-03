"use client";

import dynamic from "next/dynamic";

// Dynamically load Map with SSR disabled
const Map = dynamic(() => import("./Map"), {
  ssr: false,
});

const MapWrapper = () => {
  return <Map />;
};

export default MapWrapper;
