const customerRepository = require('../../data/repositories/CustomerRepository');
const CustomerMapper = require('../../presentation/mappers/CustomerMapper');
const { ConflictError } = require('../../../../core/exceptions/AppError');
const db = require('../../../../core/database/knex');

class CreateCustomerUseCase {
  async execute({ name, email, phone, address }) {
    if (email) {
      const existing = await db('customers').where('email', email).first();
      if (existing) throw new ConflictError('A customer with this email already exists.');
    }
    const row = await customerRepository.create({ name, email, phone, address });
    return CustomerMapper.toResponseDTO(CustomerMapper.toDomain(row));
  }
}

module.exports = new CreateCustomerUseCase();
