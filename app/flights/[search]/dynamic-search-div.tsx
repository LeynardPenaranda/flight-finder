import { getFlights } from "@/lib/server/getFlights";
import Result from "./search-result";

const SearchResult = async ({ destination }: { destination: string }) => {
  const res = await getFlights(destination);

  if (!res || res.length === 0) {
    console.warn("No flights found for:", destination);
    return <div className="text-gray-500 p-4">No flights found.</div>;
  }

  return (
    <div>
      <Result res={res} />
    </div>
  );
};

export default SearchResult;
