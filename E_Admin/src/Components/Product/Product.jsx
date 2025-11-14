import React, { useState } from 'react'
import './Product.css'
function Product() {
    const [ImageUrls, setImageUrls] = useState([])
    const [ProductData, setProductData] = useState({
        Image: []
    })

    const handleFileinput = () => {
        const input = document.getElementById('Fileinput')
        input.click()
    }

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            const imageURL = URL.createObjectURL(file); // create a preview URL
            setImageUrls([...ImageUrls, imageURL]);
            setProductData({ ...ProductData, Image: [...ProductData.Image, file] })
            // store image as base64 string
        } else {
            alert("Please select an image file (jpg, png, etc.)");
        }
    }
    const handlesubmit = () => {
        console.log(ProductData);

    }
    const handlechange = (e) => {
        setProductData({ ...ProductData, [e.target.name]: e.target.value })

    }
    const handlechangecheck=(e)=>{
        setProductData({ ...ProductData, [e.target.name]:e.target.value  })
        
    }

    return (
        <div className='mt-3 '>
            <p>Product Images</p>
            <div className="Image_box">
                <div className="Image" id='Upload' onClick={handleFileinput}>
                    <img src="https://i.pinimg.com/1200x/67/52/c7/6752c7d13005b6e5800f0dd3b1290b45.jpg" alt="" srcset="" />
                    <input onChange={(e) => handleFileUpload(e)} type="file" className='d-none' id="Fileinput" accept="image/*" />
                </div>
                {
                    ImageUrls.length != 0 && <>
                        {
                            ImageUrls.map(url => <div className="Image">
                                <img src={url} alt="" srcset="" />
                                <input type="file " className='InBox d-none' />
                            </div>)
                        }</>
                }
            </div>
            <div className="row">
                <div className="col-4 mt-2">
                    <label>Name</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Name' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Code</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Code' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Color</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Color' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>RAM</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Ram' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Storage</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Storage' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Bettery</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Bettery' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Rate</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Rate' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>MRP</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Mrp' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2">
                    <label>Offer</label> <br />
                    <input onChange={(e) => { handlechange(e) }} name='Offer' type="text" className='productinput' />
                </div>
                <div className="col-4 mt-2" >
                    <label>Highlights</label> <br />
                    <textarea name="Highlights" id="" onChange={(e) => { handlechange(e) }}  ></textarea>
                </div>
                <div className="col-3 mt-4 d-flext gap-2 ">
                    <div className="mt-1">
                        <label htmlFor="" className='ms-3 me-4'>Stock</label>
                        <input type="checkbox" name="Stock" id="" onChange={(e) => { handlechangecheck(e) }} />
                    </div>
                    <div className="mt-3">
                        <label htmlFor="" className='ms-3 me-4'>Fast Delivery</label>
                        <input type="checkbox" name="Fast_Delivery" id="" onChange={(e) => { handlechangecheck(e) }}/>
                    </div>
                    <div className="mt-3">
                        <label htmlFor="" className='ms-3 me-4'>Bajaj Emi</label>
                        <input type="checkbox" name="Bajaj_Emi" id="" onChange={(e) => { handlechangecheck(e) }}/>
                    </div>

                </div>
            </div>


            <button className='btn' type="button" onClick={handlesubmit}>Submit</button>

        </div>
    )
}

export default Product