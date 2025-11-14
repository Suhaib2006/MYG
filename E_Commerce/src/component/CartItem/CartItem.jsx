import React from 'react'
import './CartItem.css'
import { useMyContext } from '../../Context/Context'
import { useNavigate } from 'react-router-dom'

function CartItem({ Obj }) {
  const Navigate =useNavigate()
  const {Counter} =useMyContext()

  return (
    <div className='CartItem row mt-3' onClick={()=>Navigate('/item',{state:{Obj}})}>
      <div className="col-4 Image">
        <img src={Obj.Image[0]} alt="" srcset="" />
      </div>
      <div className="col-4">
        <h4 className='Product_name'>{Obj.Name}</h4>
        <label className='Code'>{Obj.Code}</label>
        <div className="col-10">
          <label>Internal Storage</label>
          <select class="form-select" id="floatingSelectGrid">
            <option selected>{Obj.Storage}</option>
            <option value="1">One</option>
          </select>
        </div>
        <div className="col-10">
          <label>RAM</label>
          <select class="form-select" id="floatingSelectGrid">
            <option selected>{Obj.Ram}</option>
            <option value="1">One</option>
          </select>
        </div>
        <div className="col-10">
          <label>Colour</label>
          <select class="form-select" id="floatingSelectGrid">
            <option selected>{Obj.Color}</option>
            <option value="1">One</option>
          </select>
        </div>
      </div>
      <div className="col-4 cart_item_amount">
        <div className="">
          <h4 className='Cart_Rate'>₹{Obj.Rate} <label htmlFor="">x{Counter[Obj.Code]} item(s)</label> </h4>
          <div className="Counter_box">
            <div className="add">+</div>
            <div className="counter" style={{width:'40%'}}>{Counter[Obj.Code]}</div>
            <div className="less">-</div>
          </div>
        </div>
       
        <button className='col-11 btn  bg-light text-dark'>Remove</button>
      </div>
    </div>
  )
}

export default CartItem