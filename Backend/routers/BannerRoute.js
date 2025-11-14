import express from 'express'
import { addBanner,addCategoryBanner,addDealBanner,addLatestBanner,getBanner,getCategoryBanner,getDealBanner,getLatestBanner, removeBanner, removeCategoryBanner, removeDealBanner, removeLatestBanner } from '../controllers/BannerControl.js'
import multer from 'multer'

const BannerRouter = express.Router();
const LatestBannerRouter = express.Router();
const DealtBannerRouter = express.Router();
const CategoryBannerRouter = express.Router();
//image storage engine
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})
const upload = multer({ storage: storage })

BannerRouter.post('/add', upload.single('image'), addBanner)
LatestBannerRouter.post('/add',upload.single('image'), addLatestBanner)
DealtBannerRouter.post('/add',upload.single('image'), addDealBanner)
CategoryBannerRouter.post('/add',upload.single('image'), addCategoryBanner)

BannerRouter.get('/read', getBanner);
LatestBannerRouter.get('/read', getLatestBanner);
DealtBannerRouter.get('/read', getDealBanner);
CategoryBannerRouter.get('/read', getCategoryBanner);

BannerRouter.delete('/delete/:_id',removeBanner)
LatestBannerRouter.delete('/delete/:_id',removeLatestBanner)
DealtBannerRouter.delete('/delete/:_id',removeDealBanner)
CategoryBannerRouter.delete('/delete/:_id',removeCategoryBanner)

export { BannerRouter,LatestBannerRouter,DealtBannerRouter,CategoryBannerRouter}