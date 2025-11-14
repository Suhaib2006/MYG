import React, { useEffect, useState } from 'react'
import './TopBanner.css'
import axios from 'axios'
import { URLSERVER } from '../../Variable'
function TopBanner() {
    const [Refindex, setRefindex] = useState(0)
    const [Banner, setBanner] = useState([])

    useEffect(() => {
        console.log(Refindex);
        if (Banner.length !== 0) {
            setTimeout(() => {
                if (Banner.length  > Refindex + 2)
                    setRefindex((prev) => (prev + 1))
                else
                    setRefindex(0)

            }, 6000);
        }
    },[])

    const getBanner = async () => {
        const readbanner = await axios.get(`${URLSERVER}/api/banner/read`)
        setBanner(readbanner.data)
    }
    useEffect(() => {
        getBanner()
    }, [])


    return (
        <div className='TopBanner'>
            <div className="TopBanner_img">
                <img src={Banner.length !== 0 && `${URLSERVER}/image/${Banner[Refindex].image}`} alt="" srcset="" />
            </div>
            <div className="TopBanner_Icon">
                {
                    Banner && Banner.map((img, index) => (
                        <div onClick={() => setRefindex(index)} className="dot" style={{ backgroundColor: index != Refindex ? 'rgba(156, 160, 168, 0.445)' : 'rgb(0, 89, 255)' }}></div>)
                    )
                }
            </div>
        </div>
    )
}

export default TopBanner