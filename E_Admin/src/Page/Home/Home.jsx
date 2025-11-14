import React, { useState } from 'react'
import './Home.css'
import TopBanner from '../../Components/Topbanner/TopBanner'
import LatestLaunches from '../../Components/Latest Launches/LatestLaunches'
import Deal from '../../Components/Deal/Deal'
import Category from '../../Components/Category/Category'
import Product from '../../Components/Product/Product'
function Home() {
  const [Page, setPage] = useState('Products')
  return (
    <div className='Home row'>
      <div className="col-3 p-5 Button_box">
        <button className={Page == 'Logo' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Logo')}>Logo</button>
        <button className={Page == 'Top Banner' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Top Banner')}>Top Banner</button>
        <button className={Page == 'Latest Banner' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Latest Banner')}>Latest Banner</button>
        <button className={Page == 'Deal Banner' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Deal Banner')}>Deal Banner</button>
        <button className={Page == 'Category Banner' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Category Banner')}>Category Banner</button>
        <button className={Page == 'Product' ? "Active mt-3 col-11" : "Menu_btn mt-3 col-11"} onClick={() => setPage('Product')}>Product</button>
      </div>
      <div className="col-9 Create_Box ps-5">
        {Page == 'Top Banner' && <TopBanner />}
        {Page == 'Latest Banner' && <LatestLaunches />}
        {Page == 'Deal Banner' && <Deal />}
        {Page == 'Category Banner' && <Category />}
        {Page == 'Product' && <Product />}
      </div>
    </div>
  )
}

export default Home