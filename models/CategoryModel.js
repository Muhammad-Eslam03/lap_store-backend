import supabase from '../config/supabase.js';

class CategoryModel {
    static async getAllCategories() {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name');
            
        if (error) throw error;
        return data;
    }
    static async getCategoryById(id) {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .eq('id', id)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    }
}

export default CategoryModel;