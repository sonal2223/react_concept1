import React from 'react'

const OnlineStudentProps = ({student}) => {
  return (
    <div className="card p-4 m-2">'
      <h3>{student.name}</h3>
      <p>rollno: {student.rollNo}</p>
      <p>city: {student.city}</p>
      <p>course: {student.course}</p>
    </div>
  )
}

export default OnlineStudentProps