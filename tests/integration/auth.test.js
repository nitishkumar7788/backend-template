import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../src/app.js';
import { User } from '../../src/core/models/user.model.js';

beforeAll(async () => {
  await mongoose.connect('mongodb://localhost:27017/backend-template', { dbName: 'test' });
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

afterEach(async () => {
  await User.deleteMany();
});
describe('POST /api/auth/register', () => {
  //   it('should register a user successfully', async () => {
  //     const res = await request(app).post('/v1/api/auth/register').send({
  //       name: 'Jane Doe',
  //       email: 'jane@example.com',
  //       password: 'password123',
  //     });

  //     expect(res.statusCode).toEqual(201);
  //     expect(res.body.data.user).toHaveProperty('_id');
  //     expect(res.body.data.user.email).toBe('jane@example.com');
  //   });

  //   it('should not allow duplicate registration', async () => {
  //     await User.create({ name: 'Jane', email: 'jane@example.com', password: 'hashed' });
  //     const result = await request(app).post('/v1/api/auth/register').send({
  //       name: 'Jane',
  //       email: 'jane@example.com',
  //       password: 'password123',
  //     });

  //     expect(result.statusCode).toEqual(400);
  //     expect(result.body.message).toBe('User already exists');
  //   });

  it('should not allow wrong emails', async () => {
    const result = await request(app).post('/v1/api/auth/register').send({
      name: 'Jane',
      email: 'jane.com',
      password: 'password123',
    });

    console.log('resultresultresultresult', result.body);

    expect(result.statusCode).toEqual(400);
    expect(result.body.message).toBe('Not a valid email');
  });
});

// describe('POST /api/auth/login', () => {
//   beforeAll(async () => {
//     await mongoose.connect(process.env.MONGODB_URI);
//     await User.create({ email: 'test@example.com', password: await bcrypt.hash('pass1234', 10) });
//   });

//   afterAll(async () => {
//     await mongoose.connection.dropDatabase();
//     await mongoose.disconnect();
//   });

//   afterEach(async () => {
//     await User.deleteMany();
//   });

//   it('should login successfully and return token', async () => {
//     const res = await request(app).post('/api/auth/login').send({
//       email: 'test@example.com',
//       password: 'pass1234',
//     });

//     expect(res.status).toBe(200);
//     expect(res.body.token).toBeDefined();
//     expect(res.body.user.email).toBe('test@example.com');
//   });

//   it('should return error for invalid password', async () => {
//     const res = await request(app).post('/api/auth/login').send({
//       email: 'test@example.com',
//       password: 'wrongpass',
//     });

//     expect(res.status).toBe(500); // Can be 401 if you handle the error properly
//   });
// });
