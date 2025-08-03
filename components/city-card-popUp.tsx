"use client";

import { getFlights } from "@/lib/server/getFlights";
import { getImages } from "@/lib/server/getImages";
import { Flight } from "@/types";
import { ArrowLeft, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import HotelList from "./hotels";
import { Card, CardDescription, CardTitle } from "./ui/card";
import { formatIsoDate, formatMoney } from "@/lib/utils";

const CityCard = ({ destination }: { destination: string }) => {
  const [image, setImage] = useState("");
  const [flight, setFlight] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const query = destination;
  useEffect(() => {
    if (!destination || destination.trim() === "") return;

    const handleGetImage = async () => {
      try {
        setIsLoading(true);
        const imageUrl = await getImages(destination); // ✅ imageUrl is string | null
        if (!imageUrl) {
          console.warn("No image returned");
          return;
        }

        setImage(imageUrl);
      } catch (err) {
        console.error("Image fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    const handleGetFlight = async () => {
      try {
        const flights = await getFlights(query);

        if (!flights || flights.length === 0) {
          console.warn("No flights found");
          return;
        }
        setFlight(flights);
      } catch (err) {
        console.warn("No flight found", err);
      }
    };

    handleGetImage();
    handleGetFlight();
  }, [destination, query]);

  if (!destination) return null;

  return (
    <div className="h-screen border bg-background z-50">
      <div className="relative h-[15rem]">
        {isLoading ? (
          <span className="flex items-center justify-center gap-4">
            <Loader2 className="animate-spin" />
            Loading image...
          </span>
        ) : image ? (
          <Image
            src={image}
            alt={destination}
            className=" rounded-t-md shadow z-10"
            fill
            quality={100}
          />
        ) : (
          <p>No image found.</p>
        )}

        <div className="absolute z-20 h-full w-full grid grid-rows-2">
          <div>
            <div className="bg-background container w-12 h-12  flex items-center justify-center rounded-full mt-3 ml-5">
              <Link href="/explore">
                <ArrowLeft />
              </Link>
            </div>
          </div>
          {flight.length > 0 && (
            <div>
              <h1 className="text-white text-2xl font-bold ml-2 drop-shadow-2xl">
                {flight[0].presentation.suggestionTitle}
              </h1>
              <p className="text-white ml-2">
                {flight[0].presentation.subtitle}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className=" h-[70%] grid grid-rows-[10rem_1fr]">
        <div>
          <h1 className="text-center font-bold">
            Flight from {flight[0]?.presentation.suggestionTitle}
          </h1>

          <Card className="mt-5">
            <div className="flex items-center justify-around">
              <Image
                src="/tail.jpg"
                alt="airplane tail"
                width={30}
                height={30}
                className="rounded-sm"
              />
              <div>
                <CardTitle className="text-[.7rem]">
                  {flight[0]?.airplane.model} - {flight[0]?.airplane.company}
                </CardTitle>
                <CardDescription className="text-[.6rem]">
                  Depart:{formatIsoDate(flight[0]?.availableDate.departure)} -
                  Arrival: {formatIsoDate(flight[0]?.availableDate.arrival)}
                </CardDescription>
              </div>
              <div>
                <h1>{formatMoney(flight[0]?.price)}</h1>
                <div className="text-sm">
                  {flight[0]?.availableDate.duration}
                </div>
              </div>
            </div>
          </Card>
        </div>
        <div className="overflow-y-auto h-[18rem] md:h-[25rem] relative">
          <HotelList hotels={flight[0]?.hotels} />
        </div>
      </div>
    </div>
  );
};

export default CityCard;
