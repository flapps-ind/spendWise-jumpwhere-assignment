require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const connectDb = require('./config/dbConnection')
const router = require('./routes/listingRouter')
const errorHandler = require('./middleware/errorHandler')


const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api/listings', router)

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    })
})

app.use(errorHandler)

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