const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.connection_string)
        console.log("MongoDB Connected Successfully")
    }
    catch (error) {
        console.log(error)
    }
}

module.exports = connectDB