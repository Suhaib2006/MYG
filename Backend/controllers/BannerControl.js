
import { BannerModel, LatestBannerModel, DealBannerModel, CategoryBannerModel } from "../models/Banner.js";
import fs from 'fs'

//add Banner

const addBanner = async (req, res) => {
    let Image_filename = req.file ? req.file.filename : null

    const Banner = new BannerModel({
        name: req.body.name,
        category: req.body.category,
        image: Image_filename
    })

    try {
        await Banner.save()
        res.json({ status: true, message: 'Banner Added' })
    } catch (err) {
        res.json({ status: false, message: 'Error' })
    }
}

const addLatestBanner = async (req, res) => {
    let Image_filename = req.file ? req.file.filename : null

    const LatestBanner = new LatestBannerModel({
        name: req.body.name,
        category: req.body.category,
        image: Image_filename
    })

    try {
        await LatestBanner.save()
        res.json({ status: true, message: 'Banner Added' })
    } catch (err) {
        res.json({ status: false, message: 'Error' })
    }
}
const addDealBanner = async (req, res) => {
    let Image_filename = req.file ? req.file.filename : null

    const DealBanner = new DealBannerModel({
        name: req.body.name,
        category: req.body.category,
        image: Image_filename
    })

    try {
        await DealBanner.save()
        res.json({ status: true, message: 'Banner Added' })
    } catch (err) {
        res.json({ status: false, message: 'Error' })
    }
}
const addCategoryBanner = async (req, res) => {
    let Image_filename = req.file ? req.file.filename : null

    const DealBanner = new CategoryBannerModel({
        name: req.body.name,
        category: req.body.category,
        image: Image_filename
    })

    try {
        await DealBanner.save()
        res.json({ status: true, message: 'Banner Added' })
    } catch (err) {
        res.json({ status: false, message: 'Error' })
    }
}
//get banner
const getBanner = async (req, res) => {
    const items = await BannerModel.find();
    res.json(items)
}
const getLatestBanner = async (req, res) => {
    const items = await LatestBannerModel.find();
    res.json(items)
}
const getDealBanner = async (req, res) => {
    const items = await DealBannerModel.find();
    res.json(items)
}
const getCategoryBanner = async (req, res) => {
    const items = await CategoryBannerModel.find();
    res.json(items)
}
//remove banner
const removeBanner = async (req, res) => {
    const ID = req.params._id;
    const Banner = await BannerModel.findById(ID);
    fs.unlink(`uploads/${Banner.image}`, () => { })
    await BannerModel.findByIdAndDelete(Banner.id)
}
const removeLatestBanner = async (req, res) => {
    const ID = req.params._id;
    const LatestBanner = await LatestBannerModel.findById(ID);
    fs.unlink(`uploads/${LatestBanner.image}`, () => { })
    await LatestBannerModel.findByIdAndDelete(LatestBanner.id)
}
const removeDealBanner = async (req, res) => {
    const ID = req.params._id;
    const LatestBanner = await DealBannerModel.findById(ID);
    fs.unlink(`uploads/${LatestBanner.image}`, () => { })
    await DealBannerModel.findByIdAndDelete(LatestBanner.id)
}
const removeCategoryBanner = async (req, res) => {
    const ID = req.params._id;
    const LatestBanner = await CategoryBannerModel.findById(ID);
    fs.unlink(`uploads/${LatestBanner.image}`, () => { })
    await CategoryBannerModel.findByIdAndDelete(LatestBanner.id)
}


export {
    addBanner,
    addLatestBanner,
    addDealBanner,
    addCategoryBanner,
    getBanner,
    getLatestBanner,
    getDealBanner,
    getCategoryBanner,
    removeBanner,
    removeLatestBanner,
    removeDealBanner,
    removeCategoryBanner
}