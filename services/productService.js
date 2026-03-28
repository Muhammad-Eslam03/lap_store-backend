const ProductModel = require('../models/ProductModel');

class ProductService {
    // جلب جميع المنتجات
    static async getAllProducts() {
        try {
            const products = await ProductModel.getAllProducts();
            return {
                success: true,
                data: products,
                count: products.length
            };
        } catch (error) {
            throw new Error(`Error fetching products: ${error.message}`);
        }
    }

    // جلب منتج بالـ ID
    static async getProductById(id) {
        try {
            const product = await ProductModel.getProductById(id);
            if (!product) {
                return {
                    success: false,
                    message: 'Product not found'
                };
            }
            return {
                success: true,
                data: product
            };
        } catch (error) {
            throw new Error(`Error fetching product: ${error.message}`);
        }
    }

    // جلب منتجات حسب التصنيف
    static async getProductsByCategory(categoryId) {
        try {
            const products = await ProductModel.getProductsByCategory(categoryId);
            return {
                success: true,
                data: products,
                count: products.length
            };
        } catch (error) {
            throw new Error(`Error fetching products by category: ${error.message}`);
        }
    }

    // إنشاء منتج جديد
    static async createProduct(productData) {
        try {
            // التحقق من صحة البيانات
            if (!productData.name || !productData.price) {
                return {
                    success: false,
                    message: 'Name and price are required'
                };
            }

            const productId = await ProductModel.createProduct(productData);
            const newProduct = await ProductModel.getProductById(productId);
            
            return {
                success: true,
                data: newProduct,
                message: 'Product created successfully'
            };
        } catch (error) {
            throw new Error(`Error creating product: ${error.message}`);
        }
    }

    // تحديث منتج
    static async updateProduct(id, productData) {
        try {
            const existingProduct = await ProductModel.getProductById(id);
            if (!existingProduct) {
                return {
                    success: false,
                    message: 'Product not found'
                };
            }

            const affected = await ProductModel.updateProduct(id, productData);
            const updatedProduct = await ProductModel.getProductById(id);
            
            return {
                success: true,
                data: updatedProduct,
                message: 'Product updated successfully'
            };
        } catch (error) {
            throw new Error(`Error updating product: ${error.message}`);
        }
    }

    // حذف منتج
    static async deleteProduct(id) {
        try {
            const existingProduct = await ProductModel.getProductById(id);
            if (!existingProduct) {
                return {
                    success: false,
                    message: 'Product not found'
                };
            }

            await ProductModel.deleteProduct(id);
            
            return {
                success: true,
                message: 'Product deleted successfully'
            };
        } catch (error) {
            throw new Error(`Error deleting product: ${error.message}`);
        }
    }

    // التحقق من المخزون
    static async checkStock(productId, quantity) {
        try {
            const product = await ProductModel.getProductById(productId);
            if (!product) {
                return {
                    success: false,
                    message: 'Product not found'
                };
            }
            
            if (product.stock < quantity) {
                return {
                    success: false,
                    message: `Insufficient stock. Available: ${product.stock}`
                };
            }
            
            return {
                success: true,
                data: product
            };
        } catch (error) {
            throw new Error(`Error checking stock: ${error.message}`);
        }
    }
}

module.exports = ProductService;