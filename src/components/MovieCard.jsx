export default function MovieCard({ movie, imageBaseUrl }) {
  const posterUrl = movie.poster_path
    ? `${imageBaseUrl}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={movie.title} className="movie-poster" />
      <h3>{movie.title}</h3>
      <p>Release Date: {movie.release_date || "N/A"}</p>
      <p>Rating: {movie.vote_average || "N/A"}</p>
    </div>
  );
}