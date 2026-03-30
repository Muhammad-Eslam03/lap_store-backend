import supabase from '../config/supabase.js';

class ProductModel {

    static async getAllProducts() {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .order('created_at', { ascending: false });
        if (error) throw error;
        
        return data.map(p => ({
            ...p,
            category_name: p.categories?.name
        }));
    }
    static async getProductById(id) {
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .eq('id', id)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        if (!data) return null;
        
        return {
            ...data,
            category_name: data.categories?.name
        };
    }
    static async getProductsByCategory(categoryId) {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('category_id', categoryId)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        return data;
    }
    static async createProduct(productData) {
        const { name, description, price, image, stock, category_id } = productData;
        const { data, error } = await supabase
            .from('products')
            .insert([{ name, description, price, image, stock, category_id }])
            .select();
            
        if (error) throw error;
        return data[0].id;
    }
    
    static async updateProduct(id, productData) {
        const { name, description, price, image, stock, category_id } = productData;
        const { error } = await supabase
            .from('products')
            .update({ name, description, price, image, stock, category_id })
            .eq('id', id);
            
        if (error) throw error;
        return 1; 
    }


    static async deleteProduct(id) {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        return 1;
    }

    static async updateStock(id, quantity) {
        const { data: product, error: fetchError } = await supabase
            .from('products')
            .select('stock')
            .eq('id', id)
            .single();
            
        if (fetchError || !product) throw fetchError || new Error('Product not found');
        if (product.stock < quantity) return 0;

        const { error } = await supabase
            .from('products')
            .update({ stock: product.stock - quantity })
            .eq('id', id);
            
        if (error) throw error;
        return 1;
    }
}

export default ProductModel;