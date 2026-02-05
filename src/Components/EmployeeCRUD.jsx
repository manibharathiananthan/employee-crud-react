import { useEffect, useState } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeList from "./EmployeeList";

function EmployeeCRUD() {

  // Load from LocalStorage
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Mani", age: 23 },
          { id: 2, name: "Bharathi", age: 24 },
          { id: 3, name: "Arun", age: 22 },
        ];
  });

  const [editEmployee, setEditEmployee] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // ADD / UPDATE
  const saveEmployee = (employee) => {
    if (employee.id) {
      setEmployees(
        employees.map((emp) =>
          emp.id === employee.id ? employee : emp
        )
      );
    } else {
      setEmployees([
        ...employees,
        { ...employee, id: Date.now() },
      ]);
    }
    setEditEmployee(null);
  };

  // DELETE
  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  // EDIT
  const editEmp = (emp) => {
    setEditEmployee(emp);
  };

  // SEARCH
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  // SORT BY FIRST LETTER
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    const aChar = a.name.charAt(0).toLowerCase();
    const bChar = b.name.charAt(0).toLowerCase();

    return sortOrder === "asc"
      ? aChar.localeCompare(bChar)
      : bChar.localeCompare(aChar);
  });

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee CRUD</h2>

      {/* Search */}
      <input
        className="form-control mb-3"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Sort */}
      <button
        className="btn btn-secondary mb-3"
        onClick={() =>
          setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        }
      >
        Sort by Name ({sortOrder === "asc" ? "A-Z" : "Z-A"})
      </button>

      <EmployeeForm
        saveEmployee={saveEmployee}
        editEmployee={editEmployee}
      />

      <EmployeeList
        employees={sortedEmployees}
        deleteEmployee={deleteEmployee}
        editEmployee={editEmp}
      />
    </div>
  );
}

export default EmployeeCRUD;
