import React from 'react'
import './Empty.css'
import { Link } from 'react-router-dom'
function Empty() {
  return (
    <div className='Empty'>
        <div className="Empty_Box">
            <h4>No products selected</h4>
        </div>
        <div className="Empty_Link">
            <Link to={'/'} className='mt-4'>Continue To Shop</Link>
        </div>
    </div>
  )
}

export default Empty