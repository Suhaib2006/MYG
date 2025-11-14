import React from 'react'
import './Cart.css'
import { useMyContext } from '../../Context/Context'
import Empty from '../../component/Empty/Empty'
import CartItem from '../../component/CartItem/CartItem'
import Chart from '../../component/Chart/Chart'
function Cart() {
    const { Cart, setCart } = useMyContext()
    return (
        <>
            {
                Cart.length ?
                    <div className='Cart row'>
                        <div className="col-8">
                            {
                                Cart.map(Obj=><CartItem Obj={Obj} />)
                            }
                        </div>
                        <div className="col-4">
                            <Chart />
                        </div>
                    </div> :
                    <Empty />
            }
        </>
    )
}

export default Cart