const customerRepository = require('../../data/repositories/CustomerRepository');
const CustomerMapper = require('../../presentation/mappers/CustomerMapper');
const { NotFoundError } = require('../../../../core/exceptions/AppError');

class UpdateCustomerUseCase {
  async execute(id, data) {
    const existing = await customerRepository.findById(id);
    if (!existing) throw new NotFoundError(`Customer ${id} not found.`);
    const allowed = ['name', 'email', 'phone', 'address', 'is_active'];
    const update = {};
    allowed.forEach((k) => { if (data[k] !== undefined) update[k] = data[k]; });
    const row = await customerRepository.update(id, update);
    return CustomerMapper.toResponseDTO(CustomerMapper.toDomain(row));
  }
}

module.exports = new UpdateCustomerUseCase();
