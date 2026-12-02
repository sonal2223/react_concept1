import React from 'react'

const ProgressBar = ({subject, color, percent}) => {
  return (
    <div className='mb-3'>
        <div className="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
  <div className={`progress-bar bg-${color}`} style={{ width: `${percent}%` }}>
    {percent}%
  </div>
</div>

    </div>
  )
}

export default ProgressBar