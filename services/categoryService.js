import CategoryModel from '../models/CategoryModel.js';

class CategoryService {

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

export default CategoryService;