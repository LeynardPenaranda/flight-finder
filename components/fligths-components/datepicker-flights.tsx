"use client";

import { useRef, useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import type { DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";

type Props = {
  mode: "oneway" | "roundtrip";
};

export default function DatePickerDayPicker({ mode }: Props) {
  const [selected, setSelected] = useState<Date | undefined>();
  const [from, setFrom] = useState<Date | undefined>();
  const [to, setTo] = useState<Date | undefined>();
  const [activeInput, setActiveInput] = useState<
    "from" | "to" | "oneway" | null
  >(null);

  const ref = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setActiveInput(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatDate = (date?: Date) => (date ? format(date, "yyyy-MM-dd") : "");

  return (
    <div className="relative w-full max-w-md space-y-2" ref={ref}>
      <label className="text-sm font-medium capitalize block">
        {mode === "oneway" ? "Departure" : "Roundtrip"}
      </label>

      {mode === "oneway" ? (
        <>
          <input
            readOnly
            onClick={() => setActiveInput("oneway")}
            value={formatDate(selected)}
            placeholder="Select date"
            className="w-full p-2 border rounded cursor-pointer bg-white"
          />
          {activeInput === "oneway" && (
            <div className="absolute z-20 mt-1 bg-white border rounded shadow">
              <DayPicker
                mode="single"
                selected={selected}
                onSelect={(date) => {
                  setSelected(date);
                  setActiveInput(null);
                }}
              />
            </div>
          )}
        </>
      ) : (
        <>
          <div className="flex gap-2">
            <input
              readOnly
              onClick={() => setActiveInput("from")}
              value={formatDate(from)}
              placeholder="Departure date"
              className="w-full p-2 border rounded cursor-pointer bg-white"
            />
            <input
              readOnly
              onClick={() => setActiveInput("to")}
              value={formatDate(to)}
              placeholder="Return date"
              className="w-full p-2 border rounded cursor-pointer bg-white"
            />
          </div>

          {activeInput === "from" && (
            <div className="absolute z-20 mt-1 bg-white border rounded shadow">
              <DayPicker
                mode="single"
                selected={from}
                onSelect={(date) => {
                  setFrom(date);
                  setActiveInput(null);
                }}
              />
            </div>
          )}

          {activeInput === "to" && (
            <div className="absolute z-20 mt-1 bg-white border rounded shadow left-1/2">
              <DayPicker
                mode="single"
                selected={to}
                onSelect={(date) => {
                  setTo(date);
                  setActiveInput(null);
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
