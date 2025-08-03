import { AvailableFlight, Flight } from "@/types";

//Get the one specific flight
export async function getFlights(query: string): Promise<Flight[]> {
  try {
    const q = query.toLowerCase();

    const res = await fetch("http://localhost:8000/flights");
    if (!res.ok) throw new Error("Failed to fetch server");

    const data: Flight[] = await res.json();

    // Filter flights by title match
    return data.filter((flight) =>
      flight.presentation.title.toLowerCase().includes(q)
    );
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("getFlights error:", error.message);
    return [];
  }
}

export async function getFlightFrom(query: string): Promise<Flight[]> {
  try {
    const res = await fetch("http://localhost:8000/flights");
    if (!res.ok) throw new Error("Failed to fetch flights");

    const data: Flight[] = await res.json();
    const q = query.toLowerCase();

    return data.filter((flight) =>
      flight.presentation.title.toLowerCase().includes(q)
    );
  } catch (error) {
    console.error("getFlightFrom error:", error);
    return [];
  }
}

export async function getFlightTo(query: string): Promise<Flight[]> {
  try {
    const res = await fetch("http://localhost:8000/flights");
    if (!res.ok) throw new Error("Failed to fetch flights");

    const data: Flight[] = await res.json();
    const q = query.toLowerCase();

    return data.filter((flight) =>
      flight.presentation.subtitle.toLowerCase().includes(q)
    );
  } catch (error) {
    console.error("getFlightTo error:", error);
    return [];
  }
}

// Get available flight

export async function getAvailableFlights(from: string, to: string) {
  try {
    const res = await fetch("http://localhost:8000/flights");

    if (!res.ok) throw new Error("Failed to fetch server");

    const allFlights = await res.json();

    //Find the from available city
    const fromCity = allFlights.find(
      (city: Flight) => city.presentation.title === from
    );

    if (!fromCity) return null;

    //now Find the available flight from the "to" props

    const availableFlight = fromCity.availableFlightsTo?.find(
      (flight: AvailableFlight) => flight.to === to
    );

    return availableFlight || null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Fetching available flights failed", error);
  }
}

// Get all flights
export async function getAllFlights() {
  try {
    const res = await fetch("http://localhost:8000/flights");
    if (!res.ok) throw new Error("Failed to fetch in the server");
    const data = await res.json();

    return data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(error);
  }
}

// Get flight that the price is lower than 7k

export async function getFlightsBelow7k() {
  try {
    const res = await fetch("http://localhost:8000/flights");

    if (!res.ok) throw new Error("Failed to fetch from the server");

    const data = await res.json();
    const flights = Array.isArray(data) ? data : data?.flights;

    const filtered = flights.filter(
      (flight: { price: number }) => flight.price < 7000
    );

    return filtered;
  } catch (error) {
    console.error("❌ Error fetching flights:", error);
    return [];
  }
}
