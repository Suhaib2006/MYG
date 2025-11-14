import React from 'react'
import './CardItem.css'
import { useMyContext } from '../../Context/Context'
import { useNavigate } from 'react-router-dom'
function CardItem({ Obj }) {
  const navigate=useNavigate()
    const { setLove, Love,setCart,Cart } = useMyContext()
    
    return (
        <div className='CardItem mt-2' key={Obj.Code}  onClick={()=>navigate('/item',{state:{Obj}})}>
            <div className="CardItem_Image">
                <img src={Obj.Image[0]} alt="" srcset="" />
            </div>
            <div className="CardItem_Content">
                <div className="Content">
                    {Obj.Fast_Delivery && <div className="FastDelivery">2Fast Delivery</div>}
                    {Obj.Bajaj_Emi && <div className="BajajEmi">Bajaj EMi Available</div>}
                    <div className="Amount">
                        ₹{Obj.Rate}
                        <label htmlFor="">
                            <div className="Offer">-{Obj.Offer}%</div>
                        </label>
                    </div>
                    <div className="MRP_Amount">
                        MRP
                        <label htmlFor="" className='ms-1'>
                            ₹{Obj.Mrp}
                        </label>
                    </div>
                    <h7 className='mt-3'>{Obj.Name}</h7>

                    <div className="Stock mt-2">
                        {
                            Obj.Stock ?
                                <p style={{ color: 'Green' }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle" viewBox="0 0 16 16">
                                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                                        <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05" />
                                    </svg>
                                    <label htmlFor="" className='ms-2'>In Stock</label>
                                </p> :
                                <p style={{ color: 'red' }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16">
                                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                                        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                                    </svg>
                                    <label htmlFor="" className='ms-2'>Out Off Stock</label>
                                </p>
                        }
                    </div>
                </div>
                <div className="BTNs">
                    <div className="Ibotton" style={{ width: '100%' }}  onClick={(e) => {
                        e.stopPropagation()
                        const exist=Cart.some((Object) => Object.Code === Obj.Code)
                        if(!exist){
                            setCart(prev => [...prev, Obj])
                        }else{
                            alert('Exist')
                        }
                    }}>
                        <button style={{ width: '100%' }}>Add To Cart</button>
                    </div>
                    <div className="Iconbox">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-bar-chart-fill" viewBox="0 0 16 16">
                            <path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1zm5-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z" />
                        </svg>
                    </div>
                    <div className="Iconbox" onClick={(e) => {
                        e.stopPropagation()
                        const exist=Love.some((Object) => Object.Code === Obj.Code)
                        if(!exist){
                            setLove(prev => [...prev, Obj])
                        }else{
                            alert('Exist')
                        }
                    }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CardItem