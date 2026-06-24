import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/movieApi";

function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      if (!movie) return;

      try {
        const data = await getMovieDetails(movie.imdbID);
        setDetails(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadDetails();
  }, [movie]);

  if (!movie) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          width: "600px",
          maxHeight: "80vh",
          overflowY: "auto",
        }}
      >
        {!details ? (
          <h2>Loading...</h2>
        ) : (
          <>
            <img
              src={details.Poster}
              alt={details.Title}
              width="200"
            />

            <h2>{details.Title}</h2>

            <p>
              <strong>Genre:</strong> {details.Genre}
            </p>

            <p>
              <strong>IMDb Rating:</strong> {details.imdbRating}
            </p>

            <p>
              <strong>Runtime:</strong> {details.Runtime}
            </p>

            <p>
              <strong>Plot:</strong> {details.Plot}
            </p>

            <p>
              <strong>Actors:</strong> {details.Actors}
            </p>

            <button onClick={onClose}>
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default MovieModal;