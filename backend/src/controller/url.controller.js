import Url from "../models/shorturl.model.js";
import crypto from "crypto"
import asyncHandler from "../utility/asyncHandler.js";


const shortUrl = asyncHandler( async (req,res) => {
    const {originalUrl} = req.body
    
    if (!originalUrl) {
        return res.status(400).json(
            {
                message: "url required!"
            }
        )
    }
    const urlExist = await Url.findOne({
        originalUrl: originalUrl
    })
    if (urlExist) {
        return res.status(200).json({
            shortUrl: urlExist.shortUrl
        })
    }
    const shortCode = crypto.randomBytes(4).toString("hex");

    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    const url = await Url.create({
        originalUrl:originalUrl,
        shortUrl: shortUrl,
        shortCode:shortCode
    })

    res.status(200).json({
        shortUrl
    })

    
})

const redirectToUrl = asyncHandler(async (req,res) => {
    const {shortCode} = req.params
    const url = await Url.findOne({
        shortCode: shortCode
    })
    if (!url) {
        return res.status(404).json({
            message:"url Not found"
        })
    }
    url.clicks ++;
    await url.save()
    res.redirect(url.originalUrl);
})

export {
    shortUrl,
    redirectToUrl
}