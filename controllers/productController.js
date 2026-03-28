const ProductService = require('../services/productService');
const { validationResult } = require('express-validator');

const productController = {
    async getAllProducts(req, res, next) {
        try {
            const result = await ProductService.getAllProducts();
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async getProductById(req, res, next) {
        try {
            const result = await ProductService.getProductById(req.params.id);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async getProductsByCategory(req, res, next) {
        try {
            const result = await ProductService.getProductsByCategory(req.params.categoryId);
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async createProduct(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, errors: errors.array() });
            }

            const result = await ProductService.createProduct(req.body);
            if (!result.success) {
                return res.status(400).json(result);
            }
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },

    async updateProduct(req, res, next) {
        try {
            const result = await ProductService.updateProduct(req.params.id, req.body);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    },

    async deleteProduct(req, res, next) {
        try {
            const result = await ProductService.deleteProduct(req.params.id);
            if (!result.success) {
                return res.status(404).json(result);
            }
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = productController;