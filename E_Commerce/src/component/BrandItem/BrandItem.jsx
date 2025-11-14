import React from 'react'
import './BrandItem.css'
import { useMyContext } from '../../Context/Context'
function BrandItem({Obj}) {
  const {setBrandName} = useMyContext()
  return (
    <div className='BrandItem mt-2' onClick={()=>setBrandName(Obj.Name)}>
        <div className="imagebox p-2">
            <img src={Obj.Image} alt="" srcset="" />
        </div>
        
            <p className=''>{Obj.Name}</p>
    </div>
  )
}

export default BrandItem