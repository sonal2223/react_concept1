import React from 'react'

const DisplayStudentName = ({name, showDetails}) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <button className="btn btn-success" onClick={() => showDetails(name)}>View Details</button>
    </div>
  )
}

export default DisplayStudentName