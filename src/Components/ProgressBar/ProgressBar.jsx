import React from 'react'

const ProgressBar = ({ value = '0%', type }) => {
  return (
    <div className='w-[100px] h-auto overflow-hidden rounded-md bg-[#f1f1f1]'>
      <span
        className={`h-[8px] block ${type === "success" ? 'bg-green-600' : 'bg-blue-500'} ${type === "error" ? 'bg-pink-600' : 'bg-pink-600'} ${type === "warning" ? 'bg-yellow-600' : 'bg-yellow-600'}`}
        style={{ width: value }}
      ></span>
    </div>
  )
}

export default ProgressBar
