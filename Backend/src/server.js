import express from 'express'
import cors from 'cors'

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())


//Routes
import authRoute from './routes/auth.js'


//api
app.use("/api/auth", authRoute)



app.get("/", () => {
    console.log("Hello my server is runnig fine")
})

export default app;