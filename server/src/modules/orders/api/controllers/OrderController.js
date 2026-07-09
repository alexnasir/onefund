const getOrdersUseCase = require('../../application/usecases/GetOrdersUseCase');
const getOrderByIdUseCase = require('../../application/usecases/GetOrderByIdUseCase');
const createOrderUseCase = require('../../application/usecases/CreateOrderUseCase');
const updateOrderUseCase = require('../../application/usecases/UpdateOrderUseCase');
const deleteOrderUseCase = require('../../application/usecases/DeleteOrderUseCase');
const { sendSuccess, sendCreated, sendPaginated } = require('../../../../core/helpers/response');

class OrderController {
  async index(req, res, next) {
    try {
      const { data, meta } = await getOrdersUseCase.execute(req.query);
      sendPaginated(res, data, meta);
    } catch (err) { next(err); }
  }

  async show(req, res, next) {
    try {
      const order = await getOrderByIdUseCase.execute(req.params.id);
      sendSuccess(res, order);
    } catch (err) { next(err); }
  }

  async store(req, res, next) {
    try {
      const order = await createOrderUseCase.execute({ ...req.body, createdBy: req.user.id });
      sendCreated(res, order, 'Order created successfully.');
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const order = await updateOrderUseCase.execute(req.params.id, req.body);
      sendSuccess(res, order, 'Order updated successfully.');
    } catch (err) { next(err); }
  }

  async destroy(req, res, next) {
    try {
      await deleteOrderUseCase.execute(req.params.id);
      sendSuccess(res, null, 'Order deleted successfully.');
    } catch (err) { next(err); }
  }
}

module.exports = new OrderController();
