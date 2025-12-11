import { MovieDetail } from "@/widgets/movieDetail";
import { useParams } from "react-router-dom";
import { RolesList } from "@/entities/personRoles";
import { MediaList } from "@/entities/media";

const MovieDetailPage = () => {
  const { id } = useParams();
  const numberId = id ? Number(id.split("-")[0]) : 0;

  return (
    <div>
      <MovieDetail id={numberId} />
      <RolesList movieId={numberId} />
      <MediaList id={numberId} />
    </div>
  );
};

export default MovieDetailPage;
