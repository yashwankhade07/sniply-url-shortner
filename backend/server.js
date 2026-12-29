import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import 'dotenv/config';
import app from "./src/app.js";
import connectDB from './src/db/db.js';

connectDB()
app.listen(process.env.PORT,() => {
    console.log(`server is running on port: ${process.env.PORT}`);
    
})