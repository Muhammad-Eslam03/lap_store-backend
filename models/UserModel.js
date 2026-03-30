import supabase from '../config/supabase.js';

class UserModel {

    static async createUser(userData) {
        const { id, name, email, phone } = userData;
        
        const { data, error } = await supabase
            .from('users')
            .insert([{ id, name, email, phone, password: 'supabase-auth-managed' }])
            .select();
            
        if (error) throw error;
        return data[0].id;
    }
    static async getUserByEmail(email) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    }
    static async getUserById(id) {
        const { data, error } = await supabase
            .from('users')
            .select('id, name, email, phone, created_at')
            .eq('id', id)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    }
}

export default UserModel;