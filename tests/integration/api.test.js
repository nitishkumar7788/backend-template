// import request from 'supertest';
// import app from '../../src/app.js';

// describe('GET /health', () => {
//   it('should return 200 OK with status message', async () => {
//     const res = await request(app).get('/health');

//     expect(res.statusCode).toBe(200);
//     expect(res.body).toHaveProperty('status', 'ok');
//   });
// });
// describe('POST /users', () => {
//   it('should create a user', async () => {
//     const res = await request(app).post('/users').send({ name: 'Alice' });
//     expect(res.statusCode).toBe(201);
//     expect(res.body).toHaveProperty('id', 1);
//     expect(res.body).toHaveProperty('name', 'Alice');
//   });

//   it('should return 400 if name is missing', async () => {
//     const res = await request(app).post('/users').send({});
//     expect(res.statusCode).toBe(400);
//     expect(res.body).toHaveProperty('error');
//   });
// });
