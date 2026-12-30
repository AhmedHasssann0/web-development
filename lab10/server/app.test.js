const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
});

test('GET /api/posts returns 503 when there is no database', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toBe(503);
});
