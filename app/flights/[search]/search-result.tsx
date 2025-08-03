import Rating from "@/components/rating";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatIsoDate, formatMoney } from "@/lib/utils";
import { Flight } from "@/types";
import Image from "next/image";

const hotelImages = [
  {
    href: "/hotel1.jpg",
  },
  {
    href: "/hotel2.jpg",
  },
  {
    href: "/hotel3.jpg",
  },
  {
    href: "/hotel4.jpg",
  },
  {
    href: "/hotel5.jpg",
  },
];

const Result = ({ res }: { res: Flight[] }) => {
  return (
    <Accordion type="single" collapsible>
      {res.map((flight, index) => {
        // Generate hotelWithImages per flight
        const hotelWithImages =
          flight.hotels?.map((hotel, i) => ({
            ...hotel,
            image: hotelImages[i % hotelImages.length].href,
          })) || [];

        return (
          <AccordionItem key={flight.id} value={`item-${index}`}>
            <AccordionTrigger className="no-underline hover:no-underline focus:no-underline cursor-pointer ">
              <div className="w-full h-[5rem] flex items-center justify-around overflow-y-auto">
                <div className="flex flex-col">
                  <h1>{flight.presentation.suggestionTitle}</h1>
                  <p>{flight.presentation.subtitle}</p>
                </div>
                <div className="flex flex-row items-center gap-4">
                  <Image
                    src="/tail.jpg"
                    alt="airplane tail"
                    width={40}
                    height={40}
                    className="rounded-md"
                  />
                  <div>
                    <h1 className="font-bold text-[.5rem] sm:text-[1rem]">
                      {flight.airplane.model} - {flight.airplane.company}
                    </h1>
                    <p className="text-[.6rem] sm:text-[1rem]">
                      Departure: {formatIsoDate(flight.availableDate.departure)}{" "}
                      - Arrival: {formatIsoDate(flight.availableDate.arrival)}
                    </p>
                    <p>{flight.availableDate.duration}</p>
                  </div>
                </div>
                <div>
                  <h1 className="font-bold text-green-500">
                    {formatMoney(flight.price)}
                  </h1>
                </div>
              </div>
            </AccordionTrigger>

            <Separator />

            <AccordionContent>
              <h1 className="font-semibold mb-2">Hotels</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {hotelWithImages.map((hotel, i) => (
                  <Card
                    key={i}
                    className="rounded-sm flex flex-col transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-lg"
                  >
                    <div className="border relative w-full h-[10rem]">
                      <Image
                        src={hotel.image}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-center">
                        {hotel.name}
                      </CardTitle>
                      <div className="flex justify-around">
                        <div className="flex items-center">
                          <Rating value={hotel.rating} />({hotel.rating})
                        </div>
                        <div>
                          <h1>{formatMoney(hotel.price)}</h1>
                          <p>per Night</p>
                        </div>
                      </div>
                    </div>
                    <Button>Book</Button>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Result;
