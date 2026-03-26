export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="Search for a movie..."
      value={searchQuery}
      onChange={(e) => onSearchChange(e.target.value)}
      className="search-bar"
    />
  );
}