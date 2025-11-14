import React from 'react'
import './Banner.css'
import { useNavigate } from 'react-router-dom'
import { useMyContext } from '../../Context/Context'
import { URLSERVER } from '../../Variable'
function Banner({Obj}) {
  const { setBrandName } = useMyContext()
  const navigate = useNavigate()
  return (
    <div className='Banner mt-3' onClick={() => {
      navigate('/catogary', { state: { Category: Obj.category } })
      setBrandName(Obj.category)
    }}>
      <img src={Obj&&`${URLSERVER}/image/${Obj.image}`} alt="" srcset="" />
    </div>
  )
}

export default Banner