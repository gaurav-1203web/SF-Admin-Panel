import React from 'react'

const Badge = (props) => {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text[12px] capitalize ${props.status === "Pending" && 'bg-[green] text-white' } ${props.status === "Confirm" && 'bg-[blue] text-white' } ${props.status === "Delivered" && 'bg-[orange] text-white' }`}>{props.status}</span>
  )
}

export default Badge