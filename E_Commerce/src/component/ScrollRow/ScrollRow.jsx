import React from 'react'
import './ScrollRow.css'
import CardItem from '../CardItem/CardItem'
import BrandItem from '../BrandItem/BrandItem'
function ScrollRow({titel,Brands,Category}) {
    return (
        <>

            <div className='ScrollRow mt-4'>
                <h3>{titel}</h3>
                <div className="ScrollItem">
                    {
                        Category&&
                        Category.map((elem) => (
                            <CardItem Obj={elem} />
                        ))
                    }
                    {
                        Brands&&
                        Brands.Category.map((elem) => (
                            <BrandItem Obj={elem} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default ScrollRow