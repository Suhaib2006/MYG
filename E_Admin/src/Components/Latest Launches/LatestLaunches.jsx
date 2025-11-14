import React,{useState,useEffect} from 'react'
import DisplayForm from '../Topbanner/DisplayForm'
import DisplayBanner from '../Topbanner/DisplayBanner'
import New from '../New/New'
import axios from 'axios'
import { URLSERVER } from '../../Variable'
function LatestLaunches() {
    //display banners
    const [page, setpage] = useState(false)
    const getBanner = async () => {
        const readbanner = await axios.get(`${URLSERVER}/api/latestbanner/read`)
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
                page ? <DisplayBanner  suburl={'/latestbanner'} /> : <DisplayForm suburl={'/latestbanner'}/>
            }
        </div>
    )
  }
export default LatestLaunches