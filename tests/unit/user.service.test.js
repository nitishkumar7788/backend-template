// // tests/unit/user.service.test.js
// import * as userService from '../../src/services/user.service.js';
// import User from '../../src/models/user.model.js';

// jest.mock('../../src/models/user.model.js'); // 👈 Mock the model

// describe('User Service', () => {
//   afterEach(() => {
//     jest.clearAllMocks();
//   });

//   it('should create a user', async () => {
//     const mockUser = { name: 'John', email: 'john@example.com' };

//     User.create.mockResolvedValue(mockUser);

//     const result = await userService.createUser(mockUser);

//     expect(User.create).toHaveBeenCalledWith(mockUser);
//     expect(result).toEqual(mockUser);
//   });

//   it('should return all users', async () => {
//     const mockUsers = [
//       { name: 'John', email: 'john@example.com' },
//       { name: 'Jane', email: 'jane@example.com' },
//     ];

//     User.find.mockResolvedValue(mockUsers);

//     const result = await userService.getAllUsers();

//     expect(User.find).toHaveBeenCalledWith({});
//     expect(result).toEqual(mockUsers);
//   });
// });
