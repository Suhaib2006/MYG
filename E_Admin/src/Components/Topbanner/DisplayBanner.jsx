import React, { useEffect, useState } from 'react'
import { URLSERVER } from '../../Variable'
import axios from 'axios'

function DisplayBanner({suburl,size}) {
    console.log(suburl);
    
    const [BannerItems, setBannerItems] = useState([])
    const getBanner = async () => {
        const readbanner = await axios.get(`${URLSERVER}/api${suburl}/read`)
        setBannerItems(readbanner.data)
    }
    useEffect(() => {
        getBanner()
    }, [])

    const Delete = async (docid) => {
        const filter = BannerItems.filter(item => item._id !== docid);
        setBannerItems(filter);
        const res = await axios.delete(`${URLSERVER}/api${suburl}/delete/${docid}`)
        console.log(res.data);
    }
    return (
        <div className='row DisplayBanne_scroll'>
            {
                BannerItems && BannerItems.map(banner => (
                    <div className={size?"col-11 DisplayBanner mt-2":"col-6 DisplayBanner mt-2"} key={banner._id}>
                        <img src={`${URLSERVER}/image/${banner.image}`} alt="" srcset="" />
                        <div className=" mt-2 d-flex justify-content-between">
                            <div className=""><p>{banner.category}</p></div>
                            <div className=" d-flex gap-3 btn_box">
                                <button className='Update'>Update</button>
                                <button className='Remove' onClick={() => Delete(banner._id)}>Remove</button>
                            </div>
                        </div>

                    </div>
                ))
            }
        </div>
    )
}

export default DisplayBanner