import supabase from '../config/supabase.js';

class ContactModel {
    static async addMessage(userId, name, email, message) {
        const { data, error } = await supabase
            .from('contacts')
            .insert([{ user_id: userId || null, name, email, message }])
            .select();
            
        if (error) throw error;
        return data[0].id;
    }
    static async getAllMessages() {
        const { data, error } = await supabase
            .from('contacts')
            .select('*')
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        return data;
    }
}

export default ContactModel;