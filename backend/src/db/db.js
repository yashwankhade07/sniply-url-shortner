import mongoose from "mongoose";

async function connectDB() {
    
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`);

        console.log(`MongoDB Connected`);
        
    } catch (error) {
        console.log("DB CONNECTION FAILED!");
        console.error(error.message);
        process.exit(1);
        
        
    }
}

export default connectDB