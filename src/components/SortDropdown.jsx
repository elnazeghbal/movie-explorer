export default function SortDropdown({ sortBy, onSortChange }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => onSortChange(e.target.value)}
      className="sort-dropdown"
    >
      <option value="">Sort By</option>
      <option value="release_asc">Release Date (Asc)</option>
      <option value="release_desc">Release Date (Desc)</option>
      <option value="rating_asc">Rating (Asc)</option>
      <option value="rating_desc">Rating (Desc)</option>
    </select>
  );
}