const TableComponent = ({ employees, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  if (employees.length === 0) {
    return <div className="loading">No employees found</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Role</th>
          <th>Email</th>
          <th>Date of Joining</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.department}</td>
            <td>{employee.role}</td>
            <td>{employee.email}</td>
            <td>{employee.dateOfJoining}</td>
            <td>
              <button
                className="action-btn edit-btn"
                onClick={() => onEdit(employee)}
              >
                ✏️
              </button>
              <button
                className="action-btn delete-btn"
                onClick={() => onDelete(employee.id)}
              >
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableComponent;
