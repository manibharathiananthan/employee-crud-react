import EmployeeCard from "./EmployeeCard.jsx";

function EmployeeList({ employees, deleteEmployee, editEmployee }) {
  return (
    <div className="row">
      {employees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          emp={emp}
          deleteEmployee={deleteEmployee}
          editEmployee={editEmployee}
        />
      ))}
    </div>
  );
}

export default EmployeeList;
