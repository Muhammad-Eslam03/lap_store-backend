const OrderService = require('../services/orderService');

const orderController = {
    async createOrder(req, res, next) {
        try {
            const result = await OrderService.createOrder(req.user.id);
            if (!result.success) {
                return res.status(400).json(result);
            }
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },
    
    async getUserOrders(req, res, next) {
        try {
            const result = await OrderService.getUserOrders(req.user.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    },
    
    async getOrderById(req, res, next) {
        try {
            const result = await OrderService.getOrderById(req.params.id, req.user.id);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = orderController;