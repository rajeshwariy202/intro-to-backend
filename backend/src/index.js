import dotenv from "dotenv";
import connectDB from './config/database.js';
import app from "./config/app.js";

dotenv.config();


const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.log("Error: ", error);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });

    } catch (error) {
        console.log("mongooDb connection failed!!", error)
    }
}

startServer();

export default startServer;