const { Router } = require('express');
const OrderController = require('../controllers/OrderController');
const authenticate = require('../../../../core/middleware/authenticate');
const authorize = require('../../../../core/middleware/authorize');
const validate = require('../../../../core/middleware/validate');
const { createOrderValidator, updateOrderValidator, listOrdersValidator } = require('../validators/orderValidators');

const router = Router();

router.use(authenticate);

router.get('/', authorize('orders:read'), listOrdersValidator, validate, OrderController.index);
router.get('/:id', authorize('orders:read'), OrderController.show);
router.post('/', authorize('orders:create'), createOrderValidator, validate, OrderController.store);
router.put('/:id', authorize('orders:update'), updateOrderValidator, validate, OrderController.update);
router.delete('/:id', authorize('orders:delete'), OrderController.destroy);

module.exports = router;
