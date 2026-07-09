const customerRepository = require('../../data/repositories/CustomerRepository');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class DeleteCustomerUseCase {
  async execute(id) {
    const existing = await customerRepository.findById(id);
    if (!existing) throw new NotFoundError(`Customer ${id} not found.`);
    await customerRepository.delete(id);
  }
}

module.exports = new DeleteCustomerUseCase();
