import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import SortDropdown from "./components/SortDropdown";
import MovieGrid from "./components/MovieGrid";
import Pagination from "./components/Pagination";

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        let url = "";

        if (searchQuery.trim()) {
          url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            searchQuery
          )}&page=${page}`;
        } else {
url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;
        }

        const res = await fetch(url);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.status_message || "Error fetching movies");
        }

        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [page, searchQuery]);

  // Sorting logic
  const sortedMovies = useMemo(() => {
    const sorted = [...movies];

    switch (sortBy) {
      case "release_asc":
        sorted.sort(
          (a, b) =>
            new Date(a.release_date || 0) -
            new Date(b.release_date || 0)
        );
        break;

      case "release_desc":
        sorted.sort(
          (a, b) =>
            new Date(b.release_date || 0) -
            new Date(a.release_date || 0)
        );
        break;

      case "rating_asc":
        sorted.sort((a, b) => a.vote_average - b.vote_average);
        break;

      case "rating_desc":
        sorted.sort((a, b) => b.vote_average - a.vote_average);
        break;

      default:
        break;
    }

    return sorted;
  }, [movies, sortBy]);

  function handleSearchChange(value) {
    setSearchQuery(value);
    setPage(1);
  }

  function handlePrev() {
    if (page > 1) setPage(page - 1);
  }

  function handleNext() {
    setPage(page + 1);
  }

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h1>Movie Explorer</h1>

        <div className="controls">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />

          <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
        </div>
      </div>

      {/* Content */}
      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && (
        <MovieGrid
          movies={sortedMovies.slice(0, 20)}
          imageBaseUrl={IMAGE_BASE_URL}
        />
      )}

      {/* Pagination */}
      <Pagination page={page} onPrev={handlePrev} onNext={handleNext} />
    </div>
  );
}