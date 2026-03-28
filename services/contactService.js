const ContactModel = require('../models/ContactModel');

class ContactService {
    // إضافة رسالة اتصال
    static async addMessage(userId, name, email, message) {
        try {
            await ContactModel.addMessage(userId, name, email, message);
            
            return {
                success: true,
                message: 'Message sent successfully'
            };
        } catch (error) {
            throw new Error(`Error sending message: ${error.message}`);
        }
    }
    
    // جلب جميع الرسائل (للمشرف)
    static async getAllMessages() {
        try {
            const messages = await ContactModel.getAllMessages();
            return {
                success: true,
                data: messages,
                count: messages.length
            };
        } catch (error) {
            throw new Error(`Error fetching messages: ${error.message}`);
        }
    }
}

module.exports = ContactService;