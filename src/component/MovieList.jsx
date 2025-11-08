import MovieCard from "../component/MovieCard";
import { movies } from "../data";
import { useState, useEffect } from "react";
import { Select } from "antd";
import AddMovie from "./AddMovie";
import { Link } from "react-router";

const MovieList = () => {
  const [allMovies, setAllMovies] = useState(movies);

  //for filter
  function filterByTitle(value) {
    if (value === "All") {
      return setAllMovies(movies);
    }
    const titleType = movies.filter((item) => item.movie_title === value);
    setAllMovies(titleType);
  }
  //for rating
  function filterByRating(value) {
    if (value === "All") {
      return setAllMovies(movies);
    }
    const ratingType = movies.filter((item) => item.movie_rating === value);
    setAllMovies(ratingType);
  }

  const addMovie = (newMovie) => {
    setAllMovies([...movies, newMovie]);
  };

  return (
    <section className="py-16 px-10">
      {/* for title*/}
      <Select
        showSearch
        placeholder="Select title"
        optionFilterProp="label"
        onChange={filterByTitle}
        // onSearch={onSearch}
        options={[
          {
            value: "All",
            label: "All",
          },
          {
            value: "Inception",
            label: "Inception",
          },
          {
            value: "The Dark Knight",
            label: "The Dark Knight",
          },
          {
            value: "Interstellar",
            label: "Interstellar",
          },
          {
            value: "The Matrix",
            label: "The Matrix",
          },

          {
            value: "Parasite",
            label: "Parasite",
          },
        ]}
      />

      {/* for rating*/}
      <Select
        showSearch
        placeholder="Select rating"
        optionFilterProp="label"
        onChange={filterByRating}
        // onSearch={onSearch}
        options={[
          {
            value: "All",
            label: "All",
          },
          {
            value: "8.8/10",
            label: "8.8/10",
          },
          {
            value: "9.0/10",
            label: "9.0/10",
          },
          {
            value: "8.6/10",
            label: "8.6/10",
          },
          {
            value: "8.7/10",
            label: "8.7/10",
          },
          {
            value: "8.4/10",
            label: "8.4/10",
          },
          {
            value: "7.9/10",
            label: "7.9/10",
          },
          {
            value: "7.3/10",
            label: "7.3/10",
          },
        ]}
      />

      <AddMovie onAdd={addMovie} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-10 px-4">
        {allMovies.map((item) => {
          return (
            <MovieCard
              key={item.movie_id}
              movie_id={item.movie_id}
              movie_poster={item.movie_poster}
              movie_title={item.movie_title}
              movie_description={item.movie_description}
              movie_rating={item.movie_rating}
              movie_link={item.movie_link}
            />
          );
        })}
      </div>
    </section>
  );
};

export default MovieList;
