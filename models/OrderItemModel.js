import supabase from '../config/supabase.js';

class OrderItemModel {
    static async addOrderItem(orderId, productId, quantity, price) {
        const { data, error } = await supabase
            .from('order_items')
            .insert([{ order_id: orderId, product_id: productId, quantity, price }])
            .select();
            
        if (error) throw error;
        return data[0].id;
    }
    static async getOrderItems(orderId) {
        const { data, error } = await supabase
            .from('order_items')
            .select('*, products(name, image)')
            .eq('order_id', orderId);
            
        if (error) throw error;
        
        return data.map(item => ({
            ...item,
            name: item.products?.name,
            image: item.products?.image
        }));
    }
}

export default OrderItemModel;