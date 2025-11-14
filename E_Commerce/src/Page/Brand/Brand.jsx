import React, { useEffect, useState } from 'react'
import ScrollRow from '../../component/ScrollRow/ScrollRow'
import { useLocation } from 'react-router-dom';
import './Brand.css'
import Category from '../../component/Category/Category';
import { Phonecategory } from '../../assets/assets';
import { useMyContext } from '../../Context/Context';

function Brand() {
    const {BrandName}=useMyContext()
    useEffect(() => {
        window.scrollTo(0, 0);
        return 
    }, [])

    const { Obj } = useLocation().state || {};
    return (
        <>
            <ScrollRow titel={'Shop By'} Brands={Obj} />
            <div className="Brand row mt-5">
                <div className="col-3"><h4>Type</h4></div>
                <div className="col-9">
                    <h3 className='text-center'>{BrandName}</h3>
                    <Category Obj={Phonecategory} Flex/>
                </div>
            </div>
        </>
    )
}

export default Brand