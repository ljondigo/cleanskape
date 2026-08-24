import mongoose from 'mongoose';

export async function connectDB(uri) {
  // Fail fast instead of hanging requests indefinitely when MongoDB is unreachable.
  mongoose.set('bufferCommands', false);

  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
  });
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err.message);
  });

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}
