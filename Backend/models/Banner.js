import mongoose from "mongoose";

const BannerSchema = new mongoose.Schema({
    name: {type:String,require:true},
    image: {type:String},
    category: {type:String,require:true}
});
 const BannerModel= mongoose.models.Banner || mongoose.model("Banner", BannerSchema);
 const LatestBannerModel= mongoose.models.LatestBanner || mongoose.model("LatestBanner", BannerSchema);
 const DealBannerModel= mongoose.models.DealBanner || mongoose.model("DealBanner", BannerSchema);
 const CategoryBannerModel= mongoose.models.CategoryBanner || mongoose.model("CategoryBanner", BannerSchema);

 export  {BannerModel,LatestBannerModel,DealBannerModel,CategoryBannerModel}

