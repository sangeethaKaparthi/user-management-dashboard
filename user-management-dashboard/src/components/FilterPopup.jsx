function FilterPopup({ departmentFilter, setDepartmentFilter }) {
  return (
    <div className="department">
      <label>Department: </label>

      <select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Sales">Sales</option>
        <option value="Engineering">Engineering</option>
      </select>
    </div>
  );
}

export default FilterPopup;