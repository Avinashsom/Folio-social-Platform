import app from "../Backend/src/server.js"
import dotenv from 'dotenv'
import connectDB from "./src/config/db.js";

dotenv.config()

const PORT = process.env.PORT || 5000;

connectDB()


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)

})