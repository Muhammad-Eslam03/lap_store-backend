const CategoryModel = require('../models/CategoryModel');

class CategoryService {
    // جلب جميع التصنيفات
    static async getAllCategories() {
        try {
            const categories = await CategoryModel.getAllCategories();
            return {
                success: true,
                data: categories,
                count: categories.length
            };
        } catch (error) {
            throw new Error(`Error fetching categories: ${error.message}`);
        }
    }
    
    // جلب تصنيف بالـ ID
    static async getCategoryById(id) {
        try {
            const category = await CategoryModel.getCategoryById(id);
            if (!category) {
                return {
                    success: false,
                    message: 'Category not found'
                };
            }
            
            return {
                success: true,
                data: category
            };
        } catch (error) {
            throw new Error(`Error fetching category: ${error.message}`);
        }
    }
}

module.exports = CategoryService;