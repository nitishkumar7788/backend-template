import mongoose from 'mongoose';

export const connectToDatabase = async (uri, options = {}) => {
  if (mongoose.connection.readyState === 1) return;

  const defaultOptions = {};
  await mongoose.connect(uri, { ...defaultOptions, ...options });
  console.log('MongoDb URI: ', uri);

  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
  });

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
};
