function Pagination({
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  totalUsers,
}) {
  const totalPages = Math.ceil(totalUsers / pageSize);

  return (
    <div style={{ marginTop: "20px" }}>
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
       ← Previous
      </button>

      <span style={{ margin: "0 15px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next →
      </button>

      <select
        value={pageSize}
        onChange={(e) => {
          setPageSize(Number(e.target.value));
          setCurrentPage(1);
        }}
        style={{ marginLeft: "20px" }}
      >
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={25}>25</option>
      </select>
    </div>
  );
}

export default Pagination;