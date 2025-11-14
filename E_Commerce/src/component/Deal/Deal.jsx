import React from 'react'
import './Deal.css'
function Deal({Head,Img1,Img2}) {
    return (
        <div className='Deal mt-4'>
            <div className="Deal_hed mb-3">
                <h3>{Head}</h3>
            </div>
            <div className='row '>
                <div className="col-6  Deal_img">
                    <img src={Img1} alt="" srcset="" />
                </div>
                <div className="col-6  Deal_img">
                    <img src={Img2} alt="" srcset="" />
                </div>
            </div>
        </div>
    )
}

export default Deal