"use client";

import {
  ArrowLeftRight,
  MapPin,
  MapPinCheckInside,
  Search,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getFlightFrom, getFlightTo } from "@/lib/server/getFlights";
import type { Flight } from "@/types";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

const SearchInputs = ({
  from,
  destination,
}: {
  from: string;
  destination: string;
}) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [query2, setQuery2] = useState("");

  const [selectedFrom, setSelectedFrom] = useState<{
    display: string;
    value: string;
  } | null>(null);

  const [selectedTo, setSelectedTo] = useState<{
    display: string;
    value: string;
  } | null>(null);

  const [rotated, setRotated] = useState(false);
  const [fromResults, setFromResults] = useState<Flight[]>([]);
  const [toResults, setToResults] = useState<Flight[]>([]);

  // Utility: match from list using title or suggestionTitle
  const findMatchingFlight = (data: Flight[], input: string) =>
    data.find((item) => {
      const title = item.presentation.title.toLowerCase().trim();
      const suggestion = item.presentation.suggestionTitle.toLowerCase().trim();
      const inputClean = input.toLowerCase().trim();
      return title === inputClean || suggestion === inputClean;
    });

  useEffect(() => {
    const initDefaults = async () => {
      if (from) {
        const fromData = await getFlightFrom(from);
        const matchFrom = findMatchingFlight(fromData, from);

        if (matchFrom) {
          setSelectedFrom({
            display: matchFrom.presentation.suggestionTitle,
            value: matchFrom.presentation.title,
          });
          setQuery(matchFrom.presentation.suggestionTitle);
        } else {
          setQuery(from);
        }
      }

      if (destination) {
        const toData = await getFlightTo(destination);
        const matchTo = findMatchingFlight(toData, destination);

        if (matchTo) {
          setSelectedTo({
            display: matchTo.presentation.suggestionTitle,
            value: matchTo.presentation.title,
          });
          setQuery2(matchTo.presentation.suggestionTitle);
        } else {
          setQuery2(destination);
        }
      }
    };

    initDefaults();
  }, [from, destination]);

  // Autocomplete fetch
  useEffect(() => {
    const fetchFlights = async () => {
      if (query && !selectedFrom) {
        const from = await getFlightFrom(query);
        setFromResults(from);
      } else {
        setFromResults([]);
      }

      if (query2 && !selectedTo) {
        const to = await getFlightTo(query2);
        setToResults(to);
      } else {
        setToResults([]);
      }
    };

    fetchFlights();
  }, [query, query2, selectedFrom, selectedTo]);

  const handleSwap = () => {
    setQuery(query2);
    setQuery2(query);

    setSelectedFrom(selectedTo);
    setSelectedTo(selectedFrom);

    setRotated((prev) => !prev);
  };

  const handleSearch = () => {
    const fromTitle = selectedFrom?.value || query.trim();
    const destinationTitle = selectedTo?.value || query2.trim();

    if (fromTitle && destinationTitle) {
      const fromEncoded = encodeURIComponent(fromTitle);
      const toEncoded = encodeURIComponent(destinationTitle);
      router.push(
        `/flights/search?from=${fromEncoded}&destination=${toEncoded}`
      );
    }
  };

  return (
    <div className="h-full flex items-center w-full justify-center">
      <div className="flex items-center gap-2">
        {/* FROM Input */}
        <div className="relative">
          <MapPin className="absolute top-1 left-3 text-gray-500" />
          <Input
            type="text"
            placeholder="Where From?"
            className="rounded-sm h-10 text-center pl-10 pr-2"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedFrom(null);
            }}
          />
          {fromResults.length > 0 && (
            <div className="absolute z-40 bg-background border rounded mt-1 shadow">
              <ul className="max-h-60 overflow-y-auto w-[15rem]">
                {fromResults.map((from) => (
                  <li
                    key={from.id}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                    onClick={() => {
                      setQuery(from.presentation.suggestionTitle);
                      setSelectedFrom({
                        display: from.presentation.suggestionTitle,
                        value: from.presentation.title,
                      });
                      setFromResults([]);
                    }}
                  >
                    {from.presentation.suggestionTitle}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Swap */}
        <button
          onClick={handleSwap}
          className="p-1 transition-transform duration-300"
        >
          <ArrowLeftRight
            className={`text-gray-600 cursor-pointer transform ${
              rotated ? "rotate-180" : "rotate-0"
            } transition-transform duration-300`}
          />
        </button>

        {/* TO Input */}
        <div className="relative">
          <MapPinCheckInside className="absolute top-1 left-3 text-gray-500" />
          <Search
            className="text-gray-700 absolute right-2 top-1.5 cursor-pointer"
            onClick={handleSearch}
          />
          <Input
            type="text"
            placeholder="Where To?"
            className="rounded-sm h-10 text-center pl-10 pr-10"
            value={query2}
            onChange={(e) => {
              setQuery2(e.target.value);
              setSelectedTo(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          {toResults.length > 0 && (
            <div className="absolute z-40 bg-background border rounded mt-1 shadow">
              <ul className="max-h-60 overflow-y-auto w-[15rem]">
                {toResults.map((to) => (
                  <li
                    key={to.id}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                    onClick={() => {
                      setQuery2(to.presentation.suggestionTitle);
                      setSelectedTo({
                        display: to.presentation.suggestionTitle,
                        value: to.presentation.title,
                      });
                      setToResults([]);
                    }}
                  >
                    {to.presentation.suggestionTitle}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchInputs;
