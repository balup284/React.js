function EmployeeList({
  employees,
  deleteEmployee,
  editData
  
}) {

  return (
    <table border="1" cellPadding="10">

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {
          employees.map(emp => (

            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>

              <td>

                <button
                  onClick={() => editData(emp)}
              
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))
        }

      </tbody>

    </table>
  );
}

export default EmployeeList;