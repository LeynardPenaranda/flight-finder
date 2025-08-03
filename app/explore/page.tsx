import MapWrapper from "@/components/map-component/map-wrapper";
import SideDiv from "@/components/map-component/Side-div";

export const metadata = {
  title: `Map`,
};

const ExplorePage = ({
  searchParams,
}: {
  searchParams: { destination?: string };
}) => {
  const destination = searchParams.destination ?? "";

  return (
    <div className="grid  md:grid-cols-[370px_1fr] h-screen">
      <SideDiv destination={destination} />
      <div className="relative w-full h-[400px] md:h-auto overflow-hidden">
        <MapWrapper />
      </div>
    </div>
  );
};

export default ExplorePage;
