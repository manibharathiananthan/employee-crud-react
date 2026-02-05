function EmployeeCard({ emp, deleteEmployee, editEmployee }) {
  return (
    <div className="col-md-4">
      <div className="card mb-3 p-3">
        <h5>{emp.name}</h5>
        <p>Age: {emp.age}</p>

        <div className="d-flex gap-2">
          <button
            className="btn btn-warning btn-sm"
            onClick={() => editEmployee(emp)}
          >
            Edit
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteEmployee(emp.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCard;
