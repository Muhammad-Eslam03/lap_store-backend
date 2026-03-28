const CategoryService = require('../services/categoryService');

const categoryController = {
    async getAllCategories(req, res, next) {
        try {
            const result = await CategoryService.getAllCategories();
            res.json(result);
        } catch (error) {
            next(error);
        }
    },
    
    async getCategoryById(req, res, next) {
        try {
            const result = await CategoryService.getCategoryById(req.params.id);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = categoryController;