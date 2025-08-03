import SearchResult from "./dynamic-search-div";
import SearchInputs from "./search-inputs";
import type { Metadata } from "next";

type Props = {
  searchParams: { from: string; destination: string };
};

// Dynamic metadata
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Props["searchParams"];
}): Promise<Metadata> {
  const { from, destination } = searchParams;

  return {
    title: `${from} to ${destination} | Google Flight`,
  };
}

const SearchPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ from: string; destination: string }>;
}) => {
  const { from, destination } = await searchParams;

  return (
    <div className="grid grid-rows-[200px_1fr] w-full h-full">
      <div>
        <SearchInputs from={from} destination={destination} />
      </div>
      <div>
        <SearchResult destination={destination} />
      </div>
    </div>
  );
};

export default SearchPage;
