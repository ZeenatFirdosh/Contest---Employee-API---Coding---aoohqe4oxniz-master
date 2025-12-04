const fs = require('fs');
const path = require('path');

// Define the file path to store employee data
const employeesFilePath = path.join(__dirname, '../data', '/data.json');

// Function to retrieve all employees
const getAllEmployees = (req, res) => {
  fs.readFile(employeesFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    try {
      const employees = JSON.parse(data);
      res.status(200).json({ message: 'Employees data', employees });
    } catch (parseError) {
      res.status(500).json({ message: 'Internal server error' });
    }
  });
};

// Function to retrieve an employee by ID
const getEmployeeById = (req, res) => {
  const employeeId = parseInt(req.params.id);
  
  fs.readFile(employeesFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    try {
      const employees = JSON.parse(data);
      const employee = employees.find(emp => emp.id === employeeId);
      
      if (employee) {
        res.status(200).json({ message: 'Employee data', employee });
      } else {
        res.status(404).json({ message: 'Employee not found' });
      }
    } catch (parseError) {
      res.status(500).json({ message: 'Internal server error' });
    }
  });
};

// Function to create a new employee
const createEmployee = (req, res) => {
  const newEmployeeData = req.body;
  
  fs.readFile(employeesFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    try {
      const employees = JSON.parse(data);
      const newEmployee = {
        id: generateEmployeeId(employees),
        ...newEmployeeData
      };
      
      employees.push(newEmployee);
      
      fs.writeFile(employeesFilePath, JSON.stringify(employees, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(201).json({ message: 'Employee created', employee: newEmployee });
      });
    } catch (parseError) {
      res.status(500).json({ message: 'Internal server error' });
    }
  });
};

// Function to update an employee by ID
const updateEmployee = (req, res) => {
  const employeeId = parseInt(req.params.id);
  const updatedData = req.body;
  
  fs.readFile(employeesFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    try {
      const employees = JSON.parse(data);
      const employeeIndex = employees.findIndex(emp => emp.id === employeeId);
      
      if (employeeIndex === -1) {
        return res.status(404).json({ message: 'Employee not found' });
      }
      
      employees[employeeIndex] = {
        ...employees[employeeIndex],
        ...updatedData,
        id: employeeId
      };
      
      fs.writeFile(employeesFilePath, JSON.stringify(employees, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(200).json({ message: 'Employee updated', employee: employees[employeeIndex] });
      });
    } catch (parseError) {
      res.status(500).json({ message: 'Internal server error' });
    }
  });
};

// Function to delete an employee by ID
const deleteEmployee = (req, res) => {
  const employeeId = parseInt(req.params.id);
  
  fs.readFile(employeesFilePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Internal server error' });
    }
    try {
      const employees = JSON.parse(data);
      const employeeIndex = employees.findIndex(emp => emp.id === employeeId);
      
      if (employeeIndex === -1) {
        return res.status(404).json({ message: 'Employee not found' });
      }
      
      employees.splice(employeeIndex, 1);
      
      fs.writeFile(employeesFilePath, JSON.stringify(employees, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(200).json({ message: 'Employee deleted' });
      });
    } catch (parseError) {
      res.status(500).json({ message: 'Internal server error' });
    }
  });
};

// Function to generate a unique employee ID
const generateEmployeeId = (employees) => {
  if (employees.length === 0) {
    return 1;
  }
  const maxId = Math.max(...employees.map(emp => emp.id));
  return maxId + 1;
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  deleteEmployee,
  createEmployee,
  updateEmployee,
};
