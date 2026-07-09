const customerRepository = require('../../data/repositories/CustomerRepository');
const CustomerMapper = require('../../presentation/mappers/CustomerMapper');
const { getPagination, buildMeta } = require('../../../../core/helpers/pagination');

class GetCustomersUseCase {
  async execute(query) {
    const { page, limit, offset } = getPagination(query);
    const { search, sortBy, sortDir } = query;
    const [rows, total] = await Promise.all([
      customerRepository.findAll({ limit, offset, search, sortBy, sortDir }),
      customerRepository.count({ search }),
    ]);
    const data = rows.map((r) => CustomerMapper.toResponseDTO(CustomerMapper.toDomain(r)));
    return { data, meta: buildMeta(total, page, limit) };
  }
}

module.exports = new GetCustomersUseCase();
