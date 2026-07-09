const { Router } = require('express');
const CustomerController = require('../controllers/CustomerController');
const authenticate = require('../../../../core/middleware/authenticate');
const authorize = require('../../../../core/middleware/authorize');
const validate = require('../../../../core/middleware/validate');
const {
  createCustomerValidator,
  updateCustomerValidator,
  listCustomersValidator,
} = require('../validators/customerValidators');

const router = Router();

router.use(authenticate);

router.get('/',    authorize('customers:read'),   listCustomersValidator,   validate, CustomerController.index);
router.get('/:id', authorize('customers:read'),                                       CustomerController.show);
router.post('/',   authorize('customers:create'), createCustomerValidator,  validate, CustomerController.store);
router.put('/:id', authorize('customers:update'), updateCustomerValidator,  validate, CustomerController.update);
router.delete('/:id', authorize('customers:delete'),                                  CustomerController.destroy);

module.exports = router;
