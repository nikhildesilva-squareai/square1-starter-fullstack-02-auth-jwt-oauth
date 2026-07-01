const request = require('supertest');
const app = require('../src/index');

describe('Auth API', () => {
  test('POST /auth/register should create a new user and return 201 with an id', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  test('POST /auth/login should authenticate and return 200 with a token', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  test('GET /auth/profile without Authorization header should return 401', async () => {
    const res = await request(app)
      .get('/auth/profile');

    expect(res.statusCode).toBe(401);
  });
});
