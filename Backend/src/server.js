import express from 'express'
import cors from 'cors'

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    withCrendentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.get("/", () => {
    console.log("Hello my server is runnig fine")
})

export default app;