import type { Hotel as HotelType } from "@/types";
import Rating from "./rating";
import { formatMoney } from "@/lib/utils";
import Image from "next/image";

const images = [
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

const HotelList = ({ hotels }: { hotels: HotelType[] }) => {
  const hotelWithImages = hotels?.map((hotel, index) => ({
    ...hotel,
    image: images[index % images.length].href,
  }));

  return (
    <div>
      <h1 className="text-center text-2xl font-bold mb-5 sticky top-0 bg-background">
        Hotels
      </h1>
      {hotelWithImages?.map((hotel) => (
        <div
          key={hotel.name}
          className="p-2 rounded shadow-sm  flex justify-around"
        >
          <div>
            <Image
              src={hotel.image}
              alt="Hotel images"
              width={80}
              height={80}
              className="rounded-md"
            />
          </div>
          <div>
            <p className="font-semibold text-[.7rem] sm:text-1xl">
              {hotel.name}
            </p>
            <span className="flex items-center">
              <Rating value={hotel.rating} />({hotel.rating})
            </span>
          </div>

          <div>
            <p>
              {formatMoney(hotel.price)} {hotel.perNight}
            </p>
            <p>per night</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelList;
