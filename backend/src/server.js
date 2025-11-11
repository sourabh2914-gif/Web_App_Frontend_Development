import dotenv from 'dotenv'
import app from './app.js'
import mongoose from 'mongoose'

dotenv.config()

const PORT = process.env.PORT || 5000

async function start() {
	try {
		console.log("Connecting to MongoDB...");
		console.log(process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ MongoDB connected");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        process.exit(1);
    }
}

start()

import authRoute from "./routes/auth.js"


app.use("/api", authRoute)



app.listen(PORT, () => {
			console.log(`Server listening on port ${PORT}`)
})