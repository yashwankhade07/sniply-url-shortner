import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    shortUrl: {
        type: String,
        required:true,
        unique:true
    },
    shortCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    clicks: {
        type: Number,
        default: 0
    }
})
const Url = mongoose.model("Url",urlSchema)
export default Url