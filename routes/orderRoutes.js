
const express = require('express')
const router = express.Router()

const {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    getTotalRevenue,
    getOrdersPerUser
} = require('../controllers/orderController')

// Routes
router.post('/create', createOrder)
router.get('/all', getOrders)
router.put('/update/:id', updateOrderStatus)
router.delete('/delete/:id', deleteOrder)
router.get('/revenue', getTotalRevenue)
router.get('/user-orders', getOrdersPerUser)

module.exports = router
