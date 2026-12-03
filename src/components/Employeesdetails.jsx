import React from 'react'

const Employeesdetails = ({employee}) => {
  return (
    <div className="card p-4">
      <h2>{employee.name}</h2>
      <p>Salary: {employee.salary}</p>
      <p>City: {employee.city}</p>
      <p>Course: {employee.position}</p>
    </div>
  )
}

export default Employeesdetails