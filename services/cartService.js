const CartModel = require('../models/CartModel');
const ProductService = require('./productService');

class CartService {
    // جلب سلة المستخدم
    static async getCart(userId) {
        try {
            const cart = await CartModel.getCartByUser(userId);
            const total = await CartModel.getCartTotal(userId);
            
            return {
                success: true,
                data: {
                    items: cart,
                    total: total,
                    itemCount: cart.length
                }
            };
        } catch (error) {
            throw new Error(`Error fetching cart: ${error.message}`);
        }
    }
    
    // إضافة منتج للسلة
    static async addToCart(userId, productId, quantity) {
        try {
            // التحقق من المخزون
            const stockCheck = await ProductService.checkStock(productId, quantity);
            if (!stockCheck.success) {
                return stockCheck;
            }
            
            await CartModel.addToCart(userId, productId, quantity);
            
            // جلب السلة المحدثة
            const cart = await CartModel.getCartByUser(userId);
            const total = await CartModel.getCartTotal(userId);
            
            return {
                success: true,
                data: {
                    items: cart,
                    total: total,
                    itemCount: cart.length
                },
                message: 'Product added to cart successfully'
            };
        } catch (error) {
            throw new Error(`Error adding to cart: ${error.message}`);
        }
    }
    
    // تحديث كمية منتج في السلة
    static async updateCartItem(userId, productId, quantity) {
        try {
            if (quantity <= 0) {
                return await this.removeFromCart(userId, productId);
            }
            
            // التحقق من المخزون
            const stockCheck = await ProductService.checkStock(productId, quantity);
            if (!stockCheck.success) {
                return stockCheck;
            }
            
            await CartModel.updateCartItem(userId, productId, quantity);
            
            // جلب السلة المحدثة
            const cart = await CartModel.getCartByUser(userId);
            const total = await CartModel.getCartTotal(userId);
            
            return {
                success: true,
                data: {
                    items: cart,
                    total: total,
                    itemCount: cart.length
                },
                message: 'Cart updated successfully'
            };
        } catch (error) {
            throw new Error(`Error updating cart: ${error.message}`);
        }
    }
    
    // حذف منتج من السلة
    static async removeFromCart(userId, productId) {
        try {
            await CartModel.removeFromCart(userId, productId);
            
            // جلب السلة المحدثة
            const cart = await CartModel.getCartByUser(userId);
            const total = await CartModel.getCartTotal(userId);
            
            return {
                success: true,
                data: {
                    items: cart,
                    total: total,
                    itemCount: cart.length
                },
                message: 'Product removed from cart successfully'
            };
        } catch (error) {
            throw new Error(`Error removing from cart: ${error.message}`);
        }
    }
    
    // تفريغ السلة
    static async clearCart(userId) {
        try {
            await CartModel.clearCart(userId);
            
            return {
                success: true,
                data: {
                    items: [],
                    total: 0,
                    itemCount: 0
                },
                message: 'Cart cleared successfully'
            };
        } catch (error) {
            throw new Error(`Error clearing cart: ${error.message}`);
        }
    }
}

module.exports = CartService;