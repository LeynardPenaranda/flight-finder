"use client";

import { useEffect, useState } from "react";
import CityCard from "../city-card-popUp";
import MapCards from "./Cards-map";
import SideDivInput from "../sideDiv-input";

const SideDiv = ({ destination }: { destination: string }) => {
  const [dest, setDest] = useState("");

  useEffect(() => {
    setDest(destination);
  }, [destination]);

  return (
    <>
      {!dest ? (
        <div className="grid grid-rows-[250px_1fr]">
          <div className="border">
            <SideDivInput />
          </div>
          <div className="border">
            <MapCards />
          </div>
        </div>
      ) : (
        <CityCard destination={dest} />
      )}
    </>
  );
};

export default SideDiv;
