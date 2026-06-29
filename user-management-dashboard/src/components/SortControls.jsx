function SortControls({
  sortField,
  setSortField,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div>
      <select
        value={sortField}
        onChange={(e) => setSortField(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="firstName">First Name</option>
        <option value="lastName">Last Name</option>
        <option value="email">Email</option>
        <option value="department">Department</option>
      </select>

      <button
        onClick={() =>
          setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        }
      >
        {sortOrder === "asc" ? "A-Z" : "Z-A"}
      </button>
    </div>
  );
}

export default SortControls;