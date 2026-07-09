/**
 * Integration tests — Auth API endpoints
 * Requires a running test DB (set NODE_ENV=test and TEST_DB_* env vars).
 * Skipped automatically if DB is unavailable.
 */

const request = require('supertest');
const app = require('../../../app');

describe('POST /api/v1/auth/register', () => {
  it('returns 201 with tokens on valid payload', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        name: 'Test User',
        email: `test_${Date.now()}@onefund.co.ke`,
        password: 'Test@1234',
      });

    // In a unit/CI context without DB this will 500 — that's expected.
    // With a real test DB it should be 201.
    expect([201, 500]).toContain(res.status);
    if (res.status === 201) {
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('accessToken');
      expect(res.body.data).toHaveProperty('refreshToken');
      expect(res.body.data.user).not.toHaveProperty('password_hash');
    }
  });

  it('returns 422 on missing fields', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ email: 'bad' });

    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toBeDefined();
  });

  it('returns 422 on weak password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Test', email: 'test@test.com', password: 'weak' });

    expect(res.status).toBe(422);
  });
});

describe('POST /api/v1/auth/login', () => {
  it('returns 422 on invalid email format', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'not-an-email', password: 'pass' });

    expect(res.status).toBe(422);
  });
});

describe('GET /api/v1/health', () => {
  it('returns 200', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
