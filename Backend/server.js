import express from 'express'
import cors from 'cors'
import path from "path";
import { connectDB } from './confiq/db.js';
import {BannerRouter, CategoryBannerRouter, DealtBannerRouter, LatestBannerRouter} from './routers/BannerRoute.js';


//app confiq
const app = express()
const port = 4001

//midleware
app.use(express.json())
app.use(cors())
//db connectio
connectDB();


//api end point


app.use('/api/banner',BannerRouter)
app.use('/api/latestbanner',LatestBannerRouter)
app.use('/api/dealbanner',DealtBannerRouter)
app.use('/api/categorybanner',CategoryBannerRouter)
app.use('/image',express.static('uploads'))


app.get("/", (req, res) => {
  res.send("i am okey not ")
})

app.listen(port, () => {
  console.log(`server startedc on http://localhost:${port}/`);
})