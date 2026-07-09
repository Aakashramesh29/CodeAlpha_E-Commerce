const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect); // All order routes require protection

router.route('/')
  .post(createOrder)
  .get(admin, getAllOrders); // Only admin can list all orders

router.route('/myorders')
  .get(getMyOrders);

router.route('/:id')
  .get(getOrderById);

router.route('/:id/status')
  .put(admin, updateOrderStatus); // Only admin can edit order status

module.exports = router;
