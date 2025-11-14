import React from 'react'
import './Footer.css'
import { useNavigate } from 'react-router-dom'
function Footer() {
  
  const Navigate=useNavigate()
  return (
    <div className='Footer  mt-5'>
      <div className=" mb-5">
        <div className=" footer_img">

        </div>
      </div>
      <div className="row Datas">
        <div className="col-4 Data">
          <th className='ps-4'>Buyer's Account</th>
          <ul>
            <li>Sign in</li>
            <li onClick={()=>Navigate('/')}>Order</li>
            <li onClick={()=>Navigate('/wishlist')}>Wish list</li>
            <li onClick={()=>Navigate('/compare')}>Comparison list</li>
          </ul>
        </div>
        <div className="col-4 Data">
          <th className='ps-4'>Shop</th>
          <ul>
            <li>BlogS</li>
            <li>About Us</li>
            <li>Corporate</li>
            <li>Store Locator</li>
            <li>Career</li>
            <li>Terms and conditions</li>
            <li>News & Events</li>
            <li>FAQs</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="col-4 Data">
          <th className='ps-4'>Contacts</th>
          <ul>
            <li>myG Online Private Limited</li>
            <li>KKK Green Tower, Kuthiravattom, Puthiyara, Kozhikode</li>
            <li>+919249001001t</li>
            <li>sales@myg.in</li>
          </ul>
        </div>
      </div>
      <p className='mt-3'>© 2006 - 2025 myG Online Private Limited | myG Online</p>
    </div>
  )
}

export default Footer