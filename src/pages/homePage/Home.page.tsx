import { TrendsList } from "@/entities/trends";
import { TrailerList } from "@/entities/trailers";
import { TvList } from "@/entities/whatPopular";
import { HeaderSearch, SearchContent } from "@/features/search";

const HomePage = () => {
  return (
    <div className="">
      <HeaderSearch />
      <SearchContent />
      <TrendsList />
      <TrailerList />
      <TvList />
    </div>
  );
};

export default HomePage;
