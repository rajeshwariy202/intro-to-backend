import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\x1b[32m\n MongoDB connected Successfully !!!: ${connectionInstance.connection.host}\x1b[0m`);
    } catch (error) {
        console.log(`\x1b[31m\n MongoDB connection failed !!!: ${error}\x1b[0m`);
        process.exit(1)
    }
}


export default connectDB