const OrderModel = require('../models/OrderModel');
const OrderItemModel = require('../models/OrderItemModel');
const CartService = require('./cartService');
const ProductService = require('./productService');

class OrderService {
    // إنشاء طلب جديد
    static async createOrder(userId) {
        try {
            // جلب محتويات السلة
            const cart = await CartService.getCart(userId);
            if (!cart.success || cart.data.items.length === 0) {
                return {
                    success: false,
                    message: 'Cart is empty'
                };
            }
            
            const cartItems = cart.data.items;
            const total = cart.data.total;
            
            // التحقق من المخزون لكل منتج
            for (const item of cartItems) {
                const stockCheck = await ProductService.checkStock(item.product_id, item.quantity);
                if (!stockCheck.success) {
                    return {
                        success: false,
                        message: `Insufficient stock for ${item.name}`
                    };
                }
            }
            
            // إنشاء الطلب
            const orderId = await OrderModel.createOrder(userId, total);
            
            // إضافة عناصر الطلب وتحديث المخزون
            for (const item of cartItems) {
                await OrderItemModel.addOrderItem(orderId, item.product_id, item.quantity, item.price);
                await ProductService.updateStock(item.product_id, item.quantity);
            }
            
            // تفريغ السلة
            await CartService.clearCart(userId);
            
            // جلب الطلب مع تفاصيله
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
    
    // جلب جميع طلبات المستخدم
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
    
    // جلب طلب محدد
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
    
    // تحديث حالة الطلب (للمشرف)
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

module.exports = OrderService;