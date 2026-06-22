import { useEffect, useState } from "react";

function EmployeeForm({ addEmployee, editEmployee }) {

  const [form, setForm] = useState({
    name: "Baluy",
    email: "",
    department: "",
    salary: ""
  });

  useEffect(() => {

    if (editEmployee) {
      setForm(editEmployee);
    }

  }, [editEmployee]);

  const handleChange = (e) => {
    debugger
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    addEmployee(form);

    setForm({
      name: "",
      email: "",
      department: "",
      salary: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={form.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="salary"
        placeholder="Salary"
        value={form.salary}
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">
        {editEmployee ? "Update" : "Add"}
      </button>

    </form>
  );
}

export default EmployeeForm;