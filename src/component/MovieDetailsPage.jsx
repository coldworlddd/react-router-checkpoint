import { useParams } from "react-router";

import { useEffect, useState } from "react";
import { movies } from "../data";

const MovieDetailsPage = () => {
  const [movieDetails, setMovieDetails] = useState(null);
  const params = useParams();

  function findMovieDetails() {
    const ourMovies = movies.find((item) => item.movie_id === params.movie_id);
    setMovieDetails(ourMovies);
  }
  useEffect(() => {
    findMovieDetails();
  }, []);
  if (movieDetails === null) {
    return <h1>Searching</h1>;
  }

  return (
    <div className="my-2 text-gray-500 font-serif p-4 ">
      <p className="mb-2">{movieDetails.movie_description}</p>
      <p className="mb-2">{movieDetails.movie_rating}</p>
      <iframe
        width="560"
        height="315"
        src={movieDetails.movie_link}
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  );
};

export default MovieDetailsPage;
