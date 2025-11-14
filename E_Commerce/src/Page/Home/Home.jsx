import React from 'react'
import TopBanner from '../../component/TopBanner/TopBanner'
import Deal from '../../component/Deal/Deal'
import ScrollRow from '../../component/ScrollRow/ScrollRow'
import Banner from '../../component/Banner/Banner'
import Category from '../../component/Category/Category'
import { Phonecategory, BannerCatogoery } from '../../assets/assets'
import { useEffect } from 'react'
import axios from 'axios'
import { URLSERVER } from '../../Variable'
import { useState } from 'react'
function Home() {
  const [LatestBanner, setLatestBanner] = useState([])
  const [DealBanner, setDealBanner] = useState([])
  const [CategoryBanner, setCategoryBanner] = useState([])
  const getLatestBanner = async () => {
    const res1 = await axios.get(`${URLSERVER}/api/latestbanner/read`)
    setLatestBanner(res1.data);
    const res2 = await axios.get(`${URLSERVER}/api/dealbanner/read`)
    setDealBanner(res2.data);
    const res3 = await axios.get(`${URLSERVER}/api/categorybanner/read`)
    setCategoryBanner(res3.data);
    console.log(res3.data);

  }
  useEffect(() => {
    getLatestBanner()
  }, [])

  return (
    <div>
      <TopBanner />
      {LatestBanner.length == 2 && <Deal Head={'Latest Launches'} Img1={`${URLSERVER}/image/${LatestBanner[0].image}`} Img2={`${URLSERVER}/image/${LatestBanner[1].image}`} />}

      <ScrollRow titel={'myG Exclusives: Just Launched'} Category={Phonecategory} />
      {DealBanner.length == 2 && <Deal Head={'Deals on Home Appliances'} Img1={`${URLSERVER}/image/${DealBanner[0].image}`} Img2={`${URLSERVER}/image/${DealBanner[1].image}`} />}
      {CategoryBanner && <Banner Obj={CategoryBanner[0]} />}
      <Category Obj={Phonecategory} />
      {CategoryBanner && <Banner Obj={CategoryBanner[1]} />}
      <Category Obj={Phonecategory} />
      {CategoryBanner && <Banner Obj={CategoryBanner[2]} />}
      <ScrollRow titel={'myG Exclusives: Just Launched'} Category={Phonecategory} />
      {CategoryBanner && <Banner Obj={CategoryBanner[3]} />}
      <Category Obj={Phonecategory} />
      {CategoryBanner && <Banner Obj={CategoryBanner[4]} />}
      <Category Obj={Phonecategory} />
      {CategoryBanner && <Banner Obj={CategoryBanner[5]} />}
      <Category Obj={Phonecategory} />
    </div>
  )
}

export default Home