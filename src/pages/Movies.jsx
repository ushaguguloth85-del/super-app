import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { searchMovies } from "../services/movieApi";

function Movies() {
  const categories = useStore((state) => state.categories);

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
        try {
        const data = await searchMovies("cartoon");
        setMovies(data);
        } catch (error) {
        console.log(error);
        }
    };

    loadMovies();
    }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Recommendations</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={(movie) => {
              setSelectedMovie(movie);
            }}
          />
        ))}
      </div>

      <MovieModal
        movie={
          selectedMovie && {
            ...selectedMovie,
            Genre: "Animation, Adventure",
            imdbRating: "8.5",
            Plot:
              "A fun animated adventure full of excitement and entertainment.",
            Actors: "Cartoon Voice Cast",
            Runtime: "120 min",
          }
        }
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default Movies;