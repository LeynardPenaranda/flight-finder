export type Hotel = {
  name: string;
  rating: number; // 0.0 to 5.0
  price: number;
  perNight: boolean;
};

export type Flight = {
  id: string;
  skyId: string;
  entityId: string;
  lat: number;
  lng: number;
  price: number;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
  navigation: {
    entityId: string;
    entityType: string;
    localizedName: string;
    relevantFlightParams: {
      skyId: string;
      entityId: string;
      flightPlaceType: string;
      localizedName: string;
    };
    relevantHotelParams: {
      entityId: string;
      entityType: string;
      localizedName: string;
    };
  };
  availableDate: {
    departure: string; // ISO string (e.g., "2025-08-06T00:00:00")
    arrival: string;
    duration: string; // e.g., "15 hours"
  };
  airplane: {
    model: string;
    company: string;
  };

  hotels: Hotel[];
};

export type AvailableFlight = {
  skyId: string;
  title: string;
  availableDates: string[];
  from: string;
  to: string;
  price: number;
};
