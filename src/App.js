import { useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import FormPage from "./components/formpage";
import SkillFormWithApi from "./components/SkillFormWithApi";
function App() {

  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);

  const addEmployee = (employee) => {
    debugger
    if (editEmployee) {

      setEmployees(
        employees.map(emp =>
          emp.id === editEmployee.id
            ? { ...employee, id: editEmployee.id }
            : emp
        )
      );

      setEditEmployee(null);

    } else {

      setEmployees([
        ...employees,
        {
          ...employee,
          id: Date.now()
        }
      ]);
    }
  };

  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter(emp => emp.id !== id)
    );
  };

  const editData = (employee) => {
    setEditEmployee(employee);
  };

  return (
   
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "20px", color: "#333" }}>IT Skills Form with Sample API</h1>
      <p style={{ marginTop: 0, marginBottom: "24px", color: "#555" }}>
        This sample form loads initial skill data from a public API and simulates add/edit/delete operations.
      </p>
      <SkillFormWithApi />
    </div>
  );
}

export default App;