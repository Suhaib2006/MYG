import mongoose from "mongoose";

export const connectDB = async () => {
    const MONGO_URI = 'mongodb+srv://Suhaib:9895064141@cluster0.jq0107d.mongodb.net/Myg'
    await mongoose.connect(MONGO_URI)
        .then(() => console.log("✅ MongoDB Connected"))
        .catch(err => console.error("❌ MongoDB Connection Error:", err));
}