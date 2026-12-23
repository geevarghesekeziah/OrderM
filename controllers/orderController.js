
const orders = require('../models/orderModel')

// CREATE ORDER
exports.createOrder = async (req, res, next) => {
    try {
        const { userId, items } = req.body

        if (!userId || !Array.isArray(items) || items.length === 0) {
            const error = new Error("UserId and items are required")
            error.statusCode = 400
            throw error
        }

        const totalAmount = items.reduce(
            (total, item) => total + item.quantity * item.price, 0
        )

        const newOrder = new orders({
            userId,
            items,
            totalAmount
        })

        await newOrder.save()

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: newOrder
        })

    } catch (error) {
        next(error)
    }
}

// GET ALL ORDERS
exports.getOrders = async (req, res, next) => {
    try {
        const allOrders = await orders.find()

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: allOrders
        })

    } catch (error) {
        next(error)
    }
}

// UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body

        if (!['pending', 'shipped', 'delivered'].includes(status)) {
            const error = new Error("Invalid order status")
            error.statusCode = 400
            throw error
        }

        const updatedOrder = await orders.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!updatedOrder) {
            const error = new Error("Order not found")
            error.statusCode = 404
            throw error
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: updatedOrder
        })

    } catch (error) {
        next(error)
    }
}

// DELETE ORDER
exports.deleteOrder = async (req, res, next) => {
    try {
        const deletedOrder = await orders.findByIdAndDelete(req.params.id)

        if (!deletedOrder) {
            const error = new Error("Order not found")
            error.statusCode = 404
            throw error
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
            data: deletedOrder
        })

    } catch (error) {
        next(error)
    }
}

// TOTAL REVENUE
exports.getTotalRevenue = async (req, res, next) => {
    try {
        const revenue = await orders.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ])

        res.status(200).json({
            success: true,
            message: "Total revenue fetched successfully",
            data: {
                totalRevenue: revenue.length > 0 ? revenue[0].totalRevenue : 0
            }
        })

    } catch (error) {
        next(error)
    }
}

// ORDERS PER USER
exports.getOrdersPerUser = async (req, res, next) => {
    try {
        const result = await orders.aggregate([
            {
                $group: {
                    _id: "$userId",
                    totalOrders: { $sum: 1 }
                }
            }
        ])

        res.status(200).json({
            success: true,
            message: "Orders per user fetched successfully",
            data: result
        })

    } catch (error) {
        next(error)
    }
}
