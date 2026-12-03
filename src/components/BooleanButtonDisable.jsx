import React from 'react'

const BooleanButtonDisable = ({isDisabled}) => {
  return (
    <div>
        <button className='btn brn-warning' disabled={isDisabled}>Submit</button>
    </div>
  )
}

export default BooleanButtonDisable