import React from 'react'
import Empty from '../../component/Empty/Empty'
import { useMyContext } from '../../Context/Context'
import Category from '../../component/Category/Category'

function Wishlist() {
  const {Love}=useMyContext()
  return (
    <div>
      {
        Love.length?
        <Category Obj={Love} Close={true} />:
        <Empty />
      }
    </div>
  )
}

export default Wishlist