import { useEffect, useState } from "react";

function EmployeeForm({ saveEmployee, editEmployee }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (editEmployee) {
      setName(editEmployee.name);
      setAge(editEmployee.age);
    }
  }, [editEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    saveEmployee({
      id: editEmployee?.id,
      name,
      age,
    });
    setName("");
    setAge("");
  };

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button className="btn btn-primary">
        {editEmployee ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default EmployeeForm;
