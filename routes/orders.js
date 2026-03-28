const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

// جميع مسارات الطلبات تحتاج مصادقة
router.use(auth);

// إنشاء طلب جديد
router.post('/', orderController.createOrder);

// جلب جميع طلبات المستخدم
router.get('/', orderController.getUserOrders);

// جلب طلب محدد
router.get('/:id', orderController.getOrderById);

module.exports = router;