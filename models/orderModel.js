const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    items: [
        {
            productName: {
                type: String,
                required: true
            },
            quantity: {
                type: Number,
                required: true
            },
            price: {
                type: Number,
                required: true
            }
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['pending', 'shipped', 'delivered'],
        default: 'pending'
    }

}, { timestamps: true })

const orders = mongoose.model('orders', orderSchema)

module.exports = orders