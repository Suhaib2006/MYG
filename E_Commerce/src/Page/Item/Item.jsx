import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import './Item.css'
import { useMyContext } from '../../Context/Context';
import ScrollRow from '../../component/ScrollRow/ScrollRow';
import { Phonecategory } from '../../assets/assets';
function Item() {
    const { Obj } = useLocation().state || {};
    const { Counter, setCart, Cart } = useMyContext()
    useEffect(()=>{
        window.scrollTo(0, 0);
    },[])

    return (
        <>
            {
                Obj ?
                    <>
                        <div className='col-12 row Item'>
                            <div className="col-6 row">
                                {
                                    Obj.Image.map(elem => (
                                        <div className="col-6 p-2 images_item">
                                            <img src={elem} alt="" srcset="" />
                                        </div>
                                    ))
                                }
                            </div>
                            <div className="col-6 row">
                                <div className="col-6 pt-2 content">
                                    <div className="col-12 p-3 Content_box">
                                        <div className="">
                                            <svg style={{ color: 'rgb(0, 89, 255)' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-share-fill" viewBox="0 0 16 16">
                                                <path d="M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5" />
                                            </svg>
                                            <label htmlFor="" className='ms-2'>Share</label>
                                        </div>
                                        <h5 className='f-bold'>{Obj.Name}</h5>
                                        <p>CODE : {Obj.Code}</p>
                                        <p className='review'>
                                            <svg style={{ color: 'rgb(0, 89, 255)' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
                                                <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                                <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z" />
                                            </svg>
                                            <label htmlFor="" className='ms-2'>Write a review</label>
                                        </p>
                                        <div className="BRAND">
                                            <div className="BRAND_IMG">
                                                <img src={Obj.Brand_Image} alt="" srcset="" />
                                            </div>
                                            <div className="BRAND_TEXT">
                                                <p>{Obj.Brand_Name} <br />Brand</p>
                                            </div>
                                        </div>
                                    </div>
                                    {
                                        Obj.Highlights &&
                                        <div className="Content_box p-3 mt-2">
                                            <div className="">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-brightness-low" viewBox="0 0 16 16">
                                                    <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8m.5-9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m0 11a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m5-5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m-11 0a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m9.743-4.036a.5.5 0 1 1-.707-.707.5.5 0 0 1 .707.707m-7.779 7.779a.5.5 0 1 1-.707-.707.5.5 0 0 1 .707.707m7.072 0a.5.5 0 1 1 .707-.707.5.5 0 0 1-.707.707M3.757 4.464a.5.5 0 1 1 .707-.707.5.5 0 0 1-.707.707" />
                                                </svg>
                                                <label htmlFor="" className='ms-2'>Highlights</label>
                                            </div>
                                            <p className='mt-2'>{Obj.Highlights}</p>
                                        </div>
                                    }
                                </div>
                                <div className="col-6  pt-2 content">
                                    <div className="Content_box p-3 ">
                                        <p>Internal Storage : {Obj.Storage}</p>
                                        <p>RAM : {Obj.Ram}</p>
                                        <p>Colour : {Obj.Color}</p>
                                        <h3 className='Amount'> ₹{Obj.Rate}
                                            <label className='Rate_small'>
                                                (Incl. all Taxes)
                                            </label>
                                            <label className='Offer'>
                                                -{Obj.Offer}%
                                            </label>
                                        </h3>
                                        <div className="MRP">
                                            <h4>MRP {Obj.Mrp}</h4>
                                        </div>
                                        <div className="Stock">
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
                                        <div className="mt-2 CouterBox">
                                            <div className="Add">+</div>
                                            <div className="Counter" style={{ width: '100%' }}>{Counter[Obj.Code]}</div>
                                            <div className="Less">-</div>
                                        </div>
                                        <div className="BTNs d-flex mt-2 gap-2">
                                            <div className="Ibotton" style={{ width: '100%' }} onClick={(e) => {
                                                e.stopPropagation()
                                                const exist = Cart.some((Object) => Object.Code === Obj.Code)
                                                if (!exist) {
                                                    setCart(prev => [...prev, Obj])
                                                } else {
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
                                            <div className="Iconbox" onClick={() => {
                                                const exist = Cart.some((Object) => Object.Code === Obj.Code)
                                                if (!exist) {
                                                    setCart(prev => [...prev, Obj])
                                                } else {
                                                    alert('Exist')
                                                }
                                            }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                                                    <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
                                                </svg>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="col-12 p-3 Content_box mt-2">
                                        <div className="">
                                            <svg style={{ color: 'rgb(0, 89, 255)' }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                                                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                            </svg>
                                            <label htmlFor="" className='ms-2'>Check Delivery Time</label>
                                        </div>
                                        <div className="Content_box mt-2" style={{ height: '45px' }}>
                                            <input type="text" className='ps-3 Delivery_time' placeholder='Enter Your Pincode' />
                                        </div>
                                        <button className="btn col-12 p-2 mt-2 badge bg-primary" style={{ height: '40px' }}>
                                            Check Delivery Time
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <ScrollRow titel={'Related products'} Category={Phonecategory}/></> :
                    <></>
            }
        </>
    )
}

export default Item