import mongoose from 'mongoose';
import { connectToDatabase, disconnectDatabase } from '../../src/config/db.config.js';

jest.mock('mongoose', () => {
  return {
    connect: jest.fn(),
    disconnect: jest.fn(),
    connection: {
      on: jest.fn(),
      readyState: 0, // start disconnected
    },
  };
});

describe('MongoDB Config', () => {
  const uri = 'mongodb://localhost:27017/test';

  beforeEach(() => {
    jest.clearAllMocks();
    mongoose.connection.readyState = 0;
  });

  it('should connect to the database with default options', async () => {
    await connectToDatabase(uri);

    expect(mongoose.connect).toHaveBeenCalledWith(
      uri,
      expect.objectContaining({
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }),
    );
  });

  it('should not reconnect if already connected', async () => {
    mongoose.connection.readyState = 1; // simulate already connected
    await connectToDatabase(uri);
    expect(mongoose.connect).not.toHaveBeenCalled();
  });

  it('should disconnect from the database', async () => {
    mongoose.connection.readyState = 1;
    await disconnectDatabase();
    expect(mongoose.disconnect).toHaveBeenCalled();
  });

  it('should not disconnect if already disconnected', async () => {
    mongoose.connection.readyState = 0;
    await disconnectDatabase();
    expect(mongoose.disconnect).not.toHaveBeenCalled();
  });
});
