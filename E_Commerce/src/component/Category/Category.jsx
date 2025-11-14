import React from 'react'
import './Category.css'
import CardItem from '../CardItem/CardItem'
import { useMyContext } from '../../Context/Context'
import { useNavigate } from 'react-router-dom'
import { Phonecategory } from '../../assets/assets'
function Category({Category,Close,Flex}) {
  const {setLove}=useMyContext()
  return (
    <div className='Category row'>
        {
            Phonecategory.map((elem,index)=>(
                <div className={Flex?'col-4 mt-2 p-4 Close_Box':'col-3 mt-2 p-4 Close_Box'} key={index}>
                    <CardItem Obj={elem} />
                    {Close&&<div className="Close_btn p-4 mt-2">
                      <svg onClick={()=>setLove([])} xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-x" viewBox="0 0 16 16">
                        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                    </svg></div>}
                </div>
            ))
        }
    </div>
  )
}

export default Category