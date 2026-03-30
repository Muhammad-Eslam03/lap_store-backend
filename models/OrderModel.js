import supabase from '../config/supabase.js';

class OrderModel {

    static async createOrder(userId, totalPrice, status = 'pending') {
        const { data, error } = await supabase
            .from('orders')
            .insert([{ user_id: userId, total_price: totalPrice, status }])
            .select();
            
        if (error) throw error;
        return data[0].id;
    }
    static async getUserOrders(userId) {
        const { data, error } = await supabase
            .from('orders')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        return data;
    }
    static async getOrderById(orderId, userId) {
        const { data, error } = await supabase
            .from('orders')
            .select('*')
            .eq('id', orderId)
            .eq('user_id', userId)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    }
    static async updateOrderStatus(orderId, status) {
        const { error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', orderId);
            
        if (error) throw error;
        return 1;
    }
}

export default OrderModel;