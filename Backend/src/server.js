import express from 'express'


const app = express();


app.get("/", () => {
    console.log("Hello my server is runnig fine")
})

export default app;