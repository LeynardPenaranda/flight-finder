"use client";

import { getFlightsBelow7k } from "@/lib/server/getFlights";
import { useEffect, useState } from "react";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { getImages } from "@/lib/server/getImages";
import { Flight } from "@/types";
import Image from "next/image";
import { formatIsoDate, formatMoney } from "@/lib/utils";
import { useRouter } from "next/navigation";

const MapCards = () => {
  const [flight, setFlight] = useState<Flight[]>([]);
  const [images, setImages] = useState<{ [skyId: string]: string }>({});
  const router = useRouter();

  useEffect(() => {
    const loadFlights = async () => {
      const data = await getFlightsBelow7k();
      if (!data || data.length === 0) return;

      setFlight(data);

      const imageResults = await Promise.all(
        data.map(async (flight: Flight) => {
          const cityName = flight.presentation?.title || flight.skyId;
          const image = await getImages(cityName);
          return { skyId: flight.skyId, image };
        })
      );

      const imageMap: { [skyId: string]: string } = {};
      imageResults.forEach(({ skyId, image }) => {
        if (image) imageMap[skyId] = image;
      });

      setImages(imageMap);
    };

    loadFlights();
  }, []);

  // ✅ Add return
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <h1 className="text-center font-bold">Flights below ₱7k</h1>

      {flight.map((flight) => {
        const imgUrl = images[flight.skyId];
        return (
          <Card
            key={flight.skyId}
            className="w-full h-[6rem] grid grid-cols-[5rem_1fr] p-0 cursor-pointer transition-transform transform hover:scale-105 hover:shadow-lg"
            onClick={() =>
              router.push(
                `/explore?destination=${encodeURIComponent(
                  flight.presentation.title
                )}`
              )
            }
          >
            {imgUrl && (
              <div className=" relative ">
                <Image
                  src={imgUrl}
                  alt={flight.presentation.title}
                  fill
                  quality={100}
                />
              </div>
            )}
            <div className=" grid grid-rows-[1fr_1.5rem]">
              <div className="">
                <CardTitle>{flight.presentation.title}</CardTitle>
                <CardDescription className="flex flex-col items-start text-[.6rem]">
                  Departure:
                  {formatIsoDate(flight.availableDate.departure)} <br />
                  Arrival:{formatIsoDate(flight.availableDate.arrival)}
                  <p className="font-bold">{flight.availableDate.duration}</p>
                </CardDescription>
              </div>
              <div className="flex justify-end">
                <p className="px-5 font-bold">{formatMoney(flight.price)}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default MapCards;
