import HomeFlightInputs from "@/components/fligths-components/home-flight-inputs";
import HomeBanner from "@/components/home-banner";
import HomeMapDisplay from "@/components/home-maps";
import { Card } from "@/components/ui/card";

const Home = () => {
  return (
    <>
      <div className="h-[20rem] flex flex-col items-center justify-around">
        <HomeBanner />
        <h1 className="text-5xl font-medium">Flights</h1>
      </div>
      <Card className="rounded-sm bg-[var(--color-grey-200)]">
        <HomeFlightInputs />
      </Card>
      <div className="w-full h-[25rem] mt-20">
        <HomeMapDisplay />
      </div>
    </>
  );
};

export default Home;
