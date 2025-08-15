const employees = [
      { id: 1, name: 'John Doe', age: 30, department: 'IT', salary: 50000 },
      { id: 2, name: 'Alice Smith', age: 28, department: 'HR', salary: 45000 },
      { id: 3, name: 'Bob Johnson', age: 35, department: 'Finance', salary: 60000 },
      //... More employee records can be added here
    ];

    function displayEmloyees()
    {
        const totalEmp = employees.map((emp) => 
  `<p>${emp.id}: ${emp.name} - ${emp.department}</p>`).join('\n');

    document.getElementById('employeesDetails').innerHTML = totalEmp;
    }

    function calculateTotalSalaries()
    {
      const totalSal = employees.reduce((acc, emp) => acc + emp.salary, 0);
      alert(`Total Salaries: $${totalSal}`);
    }

    function displayHREmployees() 
    {
      const hrEmployees = employees.filter(emp => emp.department === 'HR');

      const hrEmployeesDisplay = hrEmployees.map((emp) => 
        `<p>${emp.id}: ${emp.name} - ${emp.department} </p>`).join('\n');
      
      document.getElementById('employeesDetails').innerHTML = hrEmployeesDisplay;
    }

    function findEmployeeById() 
    {
      const employeeId = parseInt(document.getElementById('empID').value);
      const foundEmployee = employees.find(emp => emp.id === employeeId);
      if (foundEmployee) 
        {
            document.getElementById('employeesDetails').innerHTML =`<p>${foundEmployee.id}: ${foundEmployee.name} - ${foundEmployee.department} </p>`;
        }
      else
        {
            document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this ID';
        }
   }