/**
 * Unit tests — Orders use cases
 */

jest.mock('../data/repositories/OrderRepository');
jest.mock('../../../core/cache/redis');

const orderRepository = require('../data/repositories/OrderRepository');
const GetOrdersUseCase   = require('../application/usecases/GetOrdersUseCase');
const GetOrderByIdUseCase = require('../application/usecases/GetOrderByIdUseCase');
const DeleteOrderUseCase  = require('../application/usecases/DeleteOrderUseCase');

const mockOrder = {
  id: 'order-uuid-1',
  order_number: 'ORD-20240101-12345',
  customer_id: 'cust-uuid-1',
  customer_name: 'Jane Wambui',
  customer_email: 'jane@example.com',
  created_by: 'user-uuid-1',
  status: 'pending',
  subtotal: 1000,
  tax: 160,
  total: 1160,
  notes: null,
  items: [],
  created_at: new Date(),
  updated_at: new Date(),
};

describe('GetOrdersUseCase', () => {
  it('returns paginated orders', async () => {
    orderRepository.findAll.mockResolvedValue([mockOrder]);
    orderRepository.count.mockResolvedValue(1);

    const result = await GetOrdersUseCase.execute({ page: '1', limit: '10' });

    expect(result.data).toHaveLength(1);
    expect(result.meta.total).toBe(1);
    expect(result.data[0].orderNumber).toBe('ORD-20240101-12345');
  });
});

describe('GetOrderByIdUseCase', () => {
  it('returns order when found', async () => {
    orderRepository.findById.mockResolvedValue(mockOrder);
    const order = await GetOrderByIdUseCase.execute('order-uuid-1');
    expect(order.id).toBe('order-uuid-1');
  });

  it('throws 404 when order not found', async () => {
    orderRepository.findById.mockResolvedValue(null);
    await expect(GetOrderByIdUseCase.execute('bad-id')).rejects.toMatchObject({ statusCode: 404 });
  });
});

describe('DeleteOrderUseCase', () => {
  it('deletes existing order', async () => {
    orderRepository.findById.mockResolvedValue(mockOrder);
    orderRepository.delete.mockResolvedValue(1);
    await expect(DeleteOrderUseCase.execute('order-uuid-1')).resolves.toBeUndefined();
  });

  it('throws 404 when order not found', async () => {
    orderRepository.findById.mockResolvedValue(null);
    await expect(DeleteOrderUseCase.execute('bad-id')).rejects.toMatchObject({ statusCode: 404 });
  });
});
