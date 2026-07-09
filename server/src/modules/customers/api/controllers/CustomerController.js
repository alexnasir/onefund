const getCustomersUseCase = require('../../application/usecases/GetCustomersUseCase');
const getCustomerProfileUseCase = require('../../application/usecases/GetCustomerProfileUseCase');
const createCustomerUseCase = require('../../application/usecases/CreateCustomerUseCase');
const updateCustomerUseCase = require('../../application/usecases/UpdateCustomerUseCase');
const deleteCustomerUseCase = require('../../application/usecases/DeleteCustomerUseCase');
const { sendSuccess, sendCreated, sendPaginated } = require('../../../../core/helpers/response');

class CustomerController {
  async index(req, res, next) {
    try {
      const { data, meta } = await getCustomersUseCase.execute(req.query);
      sendPaginated(res, data, meta);
    } catch (err) { next(err); }
  }

  async show(req, res, next) {
    try {
      const result = await getCustomerProfileUseCase.execute(req.params.id, req.query);
      sendSuccess(res, result);
    } catch (err) { next(err); }
  }

  async store(req, res, next) {
    try {
      const customer = await createCustomerUseCase.execute(req.body);
      sendCreated(res, customer, 'Customer created successfully.');
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const customer = await updateCustomerUseCase.execute(req.params.id, req.body);
      sendSuccess(res, customer, 'Customer updated successfully.');
    } catch (err) { next(err); }
  }

  async destroy(req, res, next) {
    try {
      await deleteCustomerUseCase.execute(req.params.id);
      sendSuccess(res, null, 'Customer deleted successfully.');
    } catch (err) { next(err); }
  }
}

module.exports = new CustomerController();
