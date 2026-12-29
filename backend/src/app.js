import express from "express"
import { shortUrl,redirectToUrl } from "./controller/url.controller.js";
import cors from "cors"


const app = express()
app.use(express.json())
const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL    
];
app.use(cors({
    origin: allowedOrigins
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