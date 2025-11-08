import React, { useState } from "react";

function AddMovie({ onAdd }) {
  const [movie_title, setTitle] = useState("");
  const [movie_description, setDescription] = useState("");
  const [movie_poster, setPoster] = useState("");
  const [movie_rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMovie = {
      movie_id: Date.now().toString(), // unique id
      movie_title,
      movie_description,
      movie_poster,
      movie_rating,
    };

    onAdd(newMovie);

    // clear form
    setTitle("");
    setDescription("");
    setPoster("");
    setRating("");
  };

  return (
    <form
      className="py-16 px-10 mx-auto grid  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
      onSubmit={handleSubmit}
      style={{ marginBottom: "20px" }}
    >
      <input
        type="text"
        placeholder="Title"
        value={movie_title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={movie_description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Poster URL"
        value={movie_poster}
        onChange={(e) => setPoster(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Rating (e.g. 7.3/10)"
        value={movie_rating}
        onChange={(e) => setRating(e.target.value)}
        required
      />
      <button
        className="border-1 border-gray-500 w-full rounded-md cursor-pointer text-sm font-medium bg-amber-100 p-2"
        type="submit"
      >
        Add Movie
      </button>
    </form>
  );
}

export default AddMovie;
