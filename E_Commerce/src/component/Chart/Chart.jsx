import React from 'react'
import './Chart.css'
function Chart() {
  return (
    <div className='Chart'>
        <div className="Promo_Code">
            <input type="text" className='ps-2' placeholder='Promo Code' />
            <button className="btn">Apply</button>
        </div>
        <div className="SpaceBox"></div>
        <div className="Rowitem mt-4">
            <p>SUBTOTAL</p>
            <h5 className='f-bold'>5546</h5>
        </div>
        <div className="Rowitem mt-2">
            <p>SHIPPING COST</p>
            <p className=''>Calculating</p>
        </div>
        <div className="SpaceBox"></div>
        <div className="Rowitem mt-2">
            <p>TOTAL</p>
            <h5 className='f-bold'>5546</h5>
        </div>
        <button className='col-12 Clear_btn' style={{height:'45px'}}>
            <h5> Clear Cart</h5>
        </button>
        <button className='col-12 bg-primary mt-2' style={{color:'white',height:'45px'}}>
            <h5> Place Order</h5>
        </button>
    </div>
  )
}

export default Chart