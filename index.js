
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const orderRoutes = require('./routes/orderRoutes')
const errorMiddleware = require('./middleware/errorMiddleware')

const app = express()

app.use(cors())
app.use(express.json())

// Connect database
connectDB()

// Routes
app.use('/api/orders', orderRoutes)

// Error middleware (must be after routes)
app.use(errorMiddleware)

app.listen(process.env.PORT, () => {
    console.log("Server running on port 3000")
})
