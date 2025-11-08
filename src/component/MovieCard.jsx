import { Link } from "react-router";

const MovieCard = ({
  movie_id,
  movie_title,
  movie_description,
  movie_poster,
  movie_rating,
  movie_link,
}) => {
  return (
    <div className="p-4 border border-gray-100 rounded-md ">
      <img
        className="h-[300px] w-[500px] object-cover rounded-md py-3"
        src={movie_poster}
      ></img>
      <h2 className="text-2xl font-bold">{movie_title}</h2>

      <Link to={`/${movie_id}`}>
        <button className="my-2 bg-black text-white p-2 rounded-2xl">
          View details
        </button>
      </Link>
    </div>
  );
};

export default MovieCard;
