import express from "express"
import { shortUrl,redirectToUrl } from "./controller/url.controller.js";
import cors from "cors"


const app = express()
app.use(express.json())
app.use(cors({
  origin: "https://frontend-zeta-lyart-95.vercel.app/",
  methods: ['POST', 'GET', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.post("/api/shorten",shortUrl);
app.get("/:shortCode",redirectToUrl)

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error"
    });
});

export default app