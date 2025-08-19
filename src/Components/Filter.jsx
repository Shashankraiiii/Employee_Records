import { roles, departments } from "../Constants/EmployeeData";

const FilterComponent = ({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  roleFilter,
  onRoleChange,
  onClearFilters,
}) => {
  return (
    <div className="filter-section">
      <div className="search-container">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search employees..."
          value={searchTerm}
          onChange={onSearchChange}
        />
      </div>

      <select
        className="filter-select"
        value={departmentFilter}
        onChange={onDepartmentChange}
      >
        <option value="">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        className="filter-select"
        value={roleFilter}
        onChange={onRoleChange}
      >
        <option value="">All Roles</option>
        {roles.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      <button className="clear-filters-btn" onClick={onClearFilters}>
        Clear Filters
      </button>
    </div>
  );
};

export default FilterComponent;
