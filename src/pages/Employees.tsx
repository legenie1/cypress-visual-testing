import React, { useState, ChangeEvent, FormEvent } from 'react'

interface Employee {
  id: number
  name: string
  email: string
  position: string
  department: string
}

interface EmployeeFormData {
  name: string
  email: string
  position: string
  department: string
}

const initialEmployees: Employee[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', position: 'Software Engineer', department: 'engineering' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', position: 'Marketing Manager', department: 'marketing' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', position: 'Sales Representative', department: 'sales' },
]

function Employees(): JSX.Element {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [departmentFilter, setDepartmentFilter] = useState<string>('')
  const [showModal, setShowModal] = useState<boolean>(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: '',
    email: '',
    position: '',
    department: ''
  })

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.position.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = !departmentFilter || emp.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const handleAddEmployee = (): void => {
    setEditingEmployee(null)
    setFormData({ name: '', email: '', position: '', department: '' })
    setShowModal(true)
  }

  const handleEditEmployee = (employee: Employee): void => {
    setEditingEmployee(employee)
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department
    })
    setShowModal(true)
  }

  const handleDeleteEmployee = (id: number): void => {
    setEmployees(employees.filter(emp => emp.id !== id))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    if (editingEmployee) {
      setEmployees(employees.map(emp => 
        emp.id === editingEmployee.id ? { ...formData, id: editingEmployee.id } : emp
      ))
    } else {
      const newEmployee: Employee = {
        ...formData,
        id: Math.max(...employees.map(e => e.id)) + 1
      }
      setEmployees([...employees, newEmployee])
    }
    setShowModal(false)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value)
  }

  const handleFilterChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setDepartmentFilter(e.target.value)
  }

  return (
    <div className="employees-container">
      <div className="employees-header">
        <h2 data-cy="employees-title">Employee Management</h2>
        <button className="btn btn-primary" data-cy="add-employee-btn" onClick={handleAddEmployee}>
          Add Employee
        </button>
      </div>
      
      <div className="search-filter-bar" data-cy="search-filter-bar">
        <div className="search-group">
          <input 
            type="text" 
            placeholder="Search employees..." 
            className="search-input"
            data-cy="search-input"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button className="search-btn" data-cy="search-btn">Search</button>
        </div>
        <div className="filter-group">
          <select 
            className="filter-select" 
            data-cy="department-filter"
            value={departmentFilter}
            onChange={handleFilterChange}
          >
            <option value="">All Departments</option>
            <option value="engineering">Engineering</option>
            <option value="marketing">Marketing</option>
            <option value="sales">Sales</option>
          </select>
        </div>
      </div>
      
      {filteredEmployees.length === 0 ? (
        <div className="empty-state" data-cy="empty-state">
          <h3>No employees found</h3>
          <p>Add your first employee to get started</p>
          <button className="btn btn-primary" data-cy="add-first-employee-btn" onClick={handleAddEmployee}>
            Add Employee
          </button>
        </div>
      ) : (
        <div className="employees-grid" data-cy="employees-grid">
          {filteredEmployees.map(emp => (
            <div key={emp.id} className="employee-card" data-cy={`employee-card-${emp.id}`}>
              <div className="employee-info">
                <h4 data-cy="employee-name">{emp.name}</h4>
                <p data-cy="employee-position">{emp.position}</p>
                <p data-cy="employee-email">{emp.email}</p>
                <span className="department-badge" data-cy="employee-department">{emp.department}</span>
              </div>
              <div className="employee-actions">
                <button 
                  className="btn-icon edit-btn" 
                  data-cy={`edit-employee-${emp.id}`}
                  onClick={() => handleEditEmployee(emp)}
                  title="Edit"
                >
                  ✏️
                </button>
                <button 
                  className="btn-icon delete-btn" 
                  data-cy={`delete-employee-${emp.id}`}
                  onClick={() => handleDeleteEmployee(emp.id)}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Employee Modal */}
      {showModal && (
        <div className="modal-overlay" data-cy="employee-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3 data-cy="modal-title">
                {editingEmployee ? 'Edit Employee' : 'Add Employee'}
              </h3>
              <button 
                className="modal-close" 
                data-cy="modal-close"
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>
            </div>
            <form className="modal-form" data-cy="employee-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="empName">Full Name</label>
                <input 
                  type="text" 
                  id="empName"
                  name="name"
                  data-cy="employee-name-input" 
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="empEmail">Email</label>
                <input 
                  type="email" 
                  id="empEmail"
                  name="email"
                  data-cy="employee-email-input" 
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="empPosition">Position</label>
                <input 
                  type="text" 
                  id="empPosition"
                  name="position"
                  data-cy="employee-position-input" 
                  className="form-input"
                  value={formData.position}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="empDepartment">Department</label>
                <select 
                  id="empDepartment"
                  name="department"
                  data-cy="employee-department-select" 
                  className="form-input"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="engineering">Engineering</option>
                  <option value="marketing">Marketing</option>
                  <option value="sales">Sales</option>
                  <option value="hr">Human Resources</option>
                </select>
              </div>
              <div className="form-buttons">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  data-cy="cancel-employee-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" data-cy="save-employee-btn">
                  {editingEmployee ? 'Update Employee' : 'Save Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Employees