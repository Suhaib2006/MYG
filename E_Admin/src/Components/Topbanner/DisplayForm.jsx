import React, { useState } from 'react'
import { URLSERVER } from '../../Variable';
import axios from 'axios'
import './TopBanner.css'
function DisplayForm({ suburl, size }) {
    console.log(suburl);
    const [Banner, setBanner] = useState({
        image: '',
        name: '',
        category: 'Choose..'
    })
    const [UrlImage, setUrlImage] = useState('')
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("image", Banner.image);
        formData.append("name", Banner.name);
        formData.append("category", Banner.category);

        if (UrlImage != '' && Banner.category != 'Choose..') {
            const response = await axios.post(`${URLSERVER}/api${suburl}/add`, formData)
            if (response.data.status) {
                setUrlImage('')
                setBanner({
                    image: '',
                    name: '',
                    category: 'Choose..'
                })
            } else {
                console.log('Error');
            }
        } else {
            console.log('fileds enter');
        }
    };
    return (
        <>
            <h6>Banner Image</h6>
            <div className="ImageBox" style={size && { width: '80%', height: '150px' }}>
                <img className='' src={UrlImage != '' ? UrlImage : 'https://i.pinimg.com/1200x/67/52/c7/6752c7d13005b6e5800f0dd3b1290b45.jpg'} alt="" srcSet="" onClick={() => fileInput.click()} />
            </div>
            <input type="file" className='d-none' id="fileInput" accept="image/*" required onChange={(e) => {
                const file = e.target.files[0];
                const name = file.name
                console.log(file);

                if (file && file.type.startsWith("image/")) {
                    setBanner({ ...Banner, image: file, name: name });
                    const imageURL = URL.createObjectURL(file); // create a preview URL
                    setUrlImage(imageURL);
                    // store image as base64 string
                } else {
                    alert("Please select an image file (jpg, png, etc.)");
                }
            }} />
            <div className="row mt-3">
                <h6>Category</h6>
                <div className="col-4">
                    <select className="form-select col-12 selection_box" id="inputGroupSelect02 " onChange={(e) => {
                        setBanner({ ...Banner, category: e.target.value });
                    }}>
                        <option selected>{Banner.category}</option>
                        <option value="myGversary">myGversary</option>
                        <option value="Washing Machines">Washing Machines</option>
                        <option value="Small Appliances">Small Appliances</option>
                        <option value="Refrigerators">Refrigerators</option>
                        <option value="Price drop alert">Price drop alert</option>
                        <option value="Apple iPad Pro Series">Apple iPad Pro Series</option>
                        <option value="Apple Macbook Pro series">Apple Macbook Pro series</option>
                        <option value="Air Conditioners">Air Conditioners</option>
                        <option value="TV">TV</option>
                        <option value="Mobile Phones">Mobile Phones</option>
                        <option value="Kitchen Appliances">Kitchen Appliances</option>
                        <option value="Laptops">Laptops</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Crockery">Crockery</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                        <option value="Water Purifier">Water Purifier</option>
                    </select>
                </div>
            </div>
            <button className='btn bg-primary col-2 mt-4 f-bold' style={{ color: 'white' }} onClick={handleSubmit}>SUBMIT</button>
        </>
    )
}

export default DisplayForm