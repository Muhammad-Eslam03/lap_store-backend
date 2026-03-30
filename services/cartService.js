import CartModel from '../models/CartModel.js';
import ProductService from './productService.js';

class CartService {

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
  
    static async addToCart(userId, productId, quantity) {
        try {

            const stockCheck = await ProductService.checkStock(productId, quantity);
            if (!stockCheck.success) {
                return stockCheck;
            }
            
            await CartModel.addToCart(userId, productId, quantity);
    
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

    static async updateCartItem(userId, productId, quantity) {
        try {
            if (quantity <= 0) {
                return await this.removeFromCart(userId, productId);
            }
            
            const stockCheck = await ProductService.checkStock(productId, quantity);
            if (!stockCheck.success) {
                return stockCheck;
            }
            
            await CartModel.updateCartItem(userId, productId, quantity);
    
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
    static async removeFromCart(userId, productId) {
        try {
            await CartModel.removeFromCart(userId, productId);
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

export default CartService;