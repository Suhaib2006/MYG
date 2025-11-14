import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './TopBanner.css'
import DisplayBanner from './DisplayBanner'
import { URLSERVER } from '../../Variable'
import DisplayForm from './DisplayForm'
import New from '../New/New'
function TopBanner() {
    //display banners
    const [page, setpage] = useState(false)
    const getBanner = async () => {
        const readbanner = await axios.get(`${URLSERVER}/api/banner/read`)
        if (readbanner.data.length !== 0) {
            
            setpage(true)
        }
        else setpage(false)
    }
    useEffect(() => {
        getBanner()
    }, [0])

    return (
        <div className='TopBanner mt-3'>
            <New setpage={setpage} page={page} />
            {
                page ? <DisplayBanner suburl='/banner' /> : <DisplayForm suburl='/banner'/>
            }
        </div>
    )
}

export default TopBanner