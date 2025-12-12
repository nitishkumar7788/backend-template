import dbService from '../../src/services/db.service.js';
import User from '../../src/models/user.model.js';

describe('DB Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return empty array on mock', async () => {
    const mockExecChain = {
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue([]),
    };

    User.find = jest.fn().mockReturnValue(mockExecChain);

    const result = await dbService.find(User, {});
    expect(result).toEqual([]);
  });
});
