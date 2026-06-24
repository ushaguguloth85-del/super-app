function MovieCard({ movie, onClick }) {
  return (
    <div
      onClick={() => onClick(movie)}
      style={{
        cursor: "pointer",
        transition: "0.3s",
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "10px",
        textAlign: "center",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;