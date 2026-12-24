import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())


//Routes
import authRoute from './routes/auth.routes.js'
import userRouter from './routes/user.routes.js';


//api
app.use("/api/auth", authRoute)
app.use("/api/user", userRouter)



app.get("/", () => {
    console.log("Hello my server is runnig fine")
})

export default app;