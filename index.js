import express from 'express'
import cors from 'cors'
import dbConnector from './config/dbConnector.js'
import allRoutes from './routes/allRoutes.js'
const app = express()


app.use(express.json())
app.use(cors())

app.get("/",(req, res)=> {
    res.json({message : "The server is running!"})
})
dbConnector()
app.use("/api", allRoutes)
app.listen(3000,()=>{
    console.log("The server is running at 3000 port")
})