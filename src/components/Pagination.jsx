export default function Pagination({ page, onPrev, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={page === 1}>
        Previous
      </button>
      <span>Page {page}</span>
      <button onClick={onNext}>Next</button>
    </div>
  );
}