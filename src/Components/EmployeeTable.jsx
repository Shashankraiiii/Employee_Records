import { useState, useEffect } from "react";
import "./style.css";
import { roles, departments } from "../Constants/EmployeeData";
import FilterComponent from "./Filter";
import TableComponent from "./Table";
import ModalComponent from "./Modal";

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    role: "",
    email: "",
    dateOfJoining: "",
  });
  const [loading, setLoading] = useState(true);

  // Fetch initial employees from API
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const users = await response.json();

        // Transform API data to match our employee structure
        const apiEmployees = users.map((user, index) => ({
          id: user.id,
          name: user.name,
          department: departments[index % departments.length],
          role: roles[index % roles.length],
          email: user.email,
          dateOfJoining: new Date(
            2020 + (index % 4),
            index % 12,
            (index % 28) + 1
          )
            .toISOString()
            .split("T")[0], // Random date for demo
        }));

        setEmployees(apiEmployees);
        setFilteredEmployees(apiEmployees);
      } catch (error) {
        console.error("Error fetching employees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Filter employees based on filters
  useEffect(() => {
    let filtered = employees;

    // Apply search term filter
    if (searchTerm) {
      filtered = filtered.filter(
        (employee) =>
          employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          employee.department
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          employee.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply department filter
    if (departmentFilter) {
      filtered = filtered.filter(
        (employee) => employee.department === departmentFilter
      );
    }

    // Apply role filter
    if (roleFilter) {
      filtered = filtered.filter((employee) => employee.role === roleFilter);
    }

    setFilteredEmployees(filtered);
  }, [searchTerm, departmentFilter, roleFilter, employees]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDepartmentChange = (e) => {
    setDepartmentFilter(e.target.value);
  };

  const handleRoleChange = (e) => {
    setRoleFilter(e.target.value);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setDepartmentFilter("");
    setRoleFilter("");
  };

  const openAddModal = () => {
    setCurrentEmployee(null);
    setFormData({
      name: "",
      department: "",
      role: "",
      email: "",
      dateOfJoining: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (employee) => {
    setCurrentEmployee(employee);
    setFormData({
      name: employee.name,
      department: employee.department,
      role: employee.role,
      email: employee.email,
      dateOfJoining: employee.dateOfJoining,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentEmployee) {
      // Update existing employee
      const updatedEmployees = employees.map((emp) =>
        emp.id === currentEmployee.id ? { ...emp, ...formData } : emp
      );
      setEmployees(updatedEmployees);
    } else {
      // Add new employee
      const newEmployee = {
        id: Math.max(...employees.map((e) => e.id), 0) + 1,
        ...formData,
      };
      setEmployees([...employees, newEmployee]);
    }

    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updatedEmployees = employees.filter((emp) => emp.id !== id);
      setEmployees(updatedEmployees);
    }
  };

  return (
    <div className="app-container">
      <h1>Employee Records</h1>

      <div className="header-section">
        <FilterComponent
          searchTerm={searchTerm}
          onSearchChange={handleSearch}
          departmentFilter={departmentFilter}
          onDepartmentChange={handleDepartmentChange}
          roleFilter={roleFilter}
          onRoleChange={handleRoleChange}
          onClearFilters={handleClearFilters}
        />
        <button className="add-employee-btn" onClick={openAddModal}>
          + Add Employee
        </button>
      </div>

      <TableComponent
        employees={filteredEmployees}
        onEdit={openEditModal}
        onDelete={handleDelete}
        loading={loading}
      />

      <ModalComponent
        isOpen={isModalOpen}
        onClose={closeModal}
        currentEmployee={currentEmployee}
        formData={formData}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        departments={departments}
        roles={roles}
      />
    </div>
  );
};

export default EmployeeTable;
