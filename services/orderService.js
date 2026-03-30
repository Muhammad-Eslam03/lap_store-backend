import OrderModel from '../models/OrderModel.js';
import OrderItemModel from '../models/OrderItemModel.js';
import CartService from './cartService.js';
import ProductService from './productService.js';

class OrderService {
    static async createOrder(userId) {
        try {
            const cart = await CartService.getCart(userId);
            if (!cart.success || cart.data.items.length === 0) {
                return {
                    success: false,
                    message: 'Cart is empty'
                };
            }
            
            const cartItems = cart.data.items;
            const total = cart.data.total;

            for (const item of cartItems) {
                const stockCheck = await ProductService.checkStock(item.product_id, item.quantity);
                if (!stockCheck.success) {
                    return {
                        success: false,
                        message: `Insufficient stock for ${item.name}`
                    };
                }
            }
            
            const orderId = await OrderModel.createOrder(userId, total);
            
            for (const item of cartItems) {
                await OrderItemModel.addOrderItem(orderId, item.product_id, item.quantity, item.price);
                await ProductService.updateStock(item.product_id, item.quantity);
            }
            
            await CartService.clearCart(userId);
            
            const order = await OrderModel.getOrderById(orderId, userId);
            const orderItems = await OrderItemModel.getOrderItems(orderId);
            
            return {
                success: true,
                data: {
                    ...order,
                    items: orderItems
                },
                message: 'Order created successfully'
            };
        } catch (error) {
            throw new Error(`Error creating order: ${error.message}`);
        }
    }
    
    static async getUserOrders(userId) {
        try {
            const orders = await OrderModel.getUserOrders(userId);
            
            return {
                success: true,
                data: orders,
                count: orders.length
            };
        } catch (error) {
            throw new Error(`Error fetching orders: ${error.message}`);
        }
    }

    static async getOrderById(orderId, userId) {
        try {
            const order = await OrderModel.getOrderById(orderId, userId);
            if (!order) {
                return {
                    success: false,
                    message: 'Order not found'
                };
            }
            
            const items = await OrderItemModel.getOrderItems(orderId);
            
            return {
                success: true,
                data: {
                    ...order,
                    items
                }
            };
        } catch (error) {
            throw new Error(`Error fetching order: ${error.message}`);
        }
    }

    static async updateOrderStatus(orderId, status) {
        try {
            const affected = await OrderModel.updateOrderStatus(orderId, status);
            if (affected === 0) {
                return {
                    success: false,
                    message: 'Order not found'
                };
            }
            
            return {
                success: true,
                message: 'Order status updated successfully'
            };
        } catch (error) {
            throw new Error(`Error updating order status: ${error.message}`);
        }
    }
}

export default OrderService;