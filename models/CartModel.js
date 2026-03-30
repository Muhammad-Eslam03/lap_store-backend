import supabase from '../config/supabase.js';

class CartModel {
    static async getCartByUser(userId) {
        const { data, error } = await supabase
            .from('cart')
            .select('*, products(name, price, image)')
            .eq('user_id', userId)
            .order('id', { ascending: false });
            
        if (error) throw error;
        
        return data.map(item => ({
            ...item,
            name: item.products?.name,
            price: item.products?.price,
            image: item.products?.image
        }));
    }
    static async addToCart(userId, productId, quantity) {
        const { data: existing, error: errExisting } = await supabase
            .from('cart')
            .select('*')
            .eq('user_id', userId)
            .eq('product_id', productId);
            
        if (errExisting) throw errExisting;

        if (existing && existing.length > 0) {
            const { error } = await supabase
                .from('cart')
                .update({ quantity: existing[0].quantity + quantity })
                .eq('user_id', userId)
                .eq('product_id', productId);
                
            if (error) throw error;
            return 1;
        } 
        else {
            const { data, error } = await supabase
                .from('cart')
                .insert([{ user_id: userId, product_id: productId, quantity }])
                .select();
                
            if (error) throw error;
            return data[0].id;
        }
    }
    static async updateCartItem(userId, productId, quantity) {
        const { error } = await supabase
            .from('cart')
            .update({ quantity })
            .eq('user_id', userId)
            .eq('product_id', productId);
            
        if (error) throw error;
        return 1;
    }
    static async removeFromCart(userId, productId) {
        const { error } = await supabase
            .from('cart')
            .delete()
            .eq('user_id', userId)
            .eq('product_id', productId);
            
        if (error) throw error;
        return 1;
    }
    static async clearCart(userId) {
        const { error } = await supabase
            .from('cart')
            .delete()
            .eq('user_id', userId);
            
        if (error) throw error;
        return 1;
    }
    static async getCartTotal(userId) {
        const { data, error } = await supabase
            .from('cart')
            .select('quantity, products(price)')
            .eq('user_id', userId);
            
        if (error) throw error;
        
        let total = 0;
        for (const item of data) {
            total += (item.products?.price || 0) * item.quantity;
        }
        return total;
    }
}

export default CartModel;