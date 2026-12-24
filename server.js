require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const connectDb = require('./config/dbConnection')


const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

const startServer = async ()=>{
    try{
        await connectDb()
        app.listen(PORT, ()=>{
            console.log(`Server running on port ${PORT}`)
        })
    } catch(err){
        console.error("Database connection failed: ", err.message)
        process.exit(1)
    }
}

startServer()