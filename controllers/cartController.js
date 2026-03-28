const CartService = require('../services/cartService');

const cartController = {
    async getCart(req, res, next) {
        try {
            const result = await CartService.getCart(req.user.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async addToCart(req, res, next) {
        try {
            const { productId, quantity } = req.body;
            
            if (!productId || !quantity || quantity < 1) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Product ID and valid quantity are required' 
                });
            }
            
            const result = await CartService.addToCart(req.user.id, productId, quantity);
            if (!result.success) {
                return res.status(400).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async updateCartItem(req, res, next) {
        try {
            const { productId, quantity } = req.body;
            
            if (!productId || quantity === undefined) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Product ID and quantity are required' 
                });
            }
            
            const result = await CartService.updateCartItem(req.user.id, productId, quantity);
            if (!result.success) {
                return res.status(400).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async removeFromCart(req, res, next) {
        try {
            const result = await CartService.removeFromCart(req.user.id, req.params.productId);
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async clearCart(req, res, next) {
        try {
            const result = await CartService.clearCart(req.user.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = cartController;