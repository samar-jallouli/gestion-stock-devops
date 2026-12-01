const request = require('supertest');
const app = require('../app');

describe('GET /health', () => {
  test('répond 200 avec le statut ok', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ko' });
  });

  test('renvoie du JSON', async () => {
    const response = await request(app).get('/health');
    expect(response.headers['content-type']).toMatch(/json/);
  });
});
