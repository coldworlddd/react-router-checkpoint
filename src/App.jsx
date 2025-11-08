import MovieDetailsPage from "./component/MovieDetailsPage";
import MovieList from "./component/MovieList";
import { Routes, Route } from "react-router";

const App = () => {
  return (
    // <div>
    //   <MovieList />
    // </div>
    <Routes>
      <Route path="/">
        <Route index element={<MovieList />} />
        <Route path=":movie_id" element={<MovieDetailsPage />} />
      </Route>
    </Routes>
  );
};
export default App;
