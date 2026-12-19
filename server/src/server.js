import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cleanskape';

function redactUri(uri) {
  return uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@');
}

async function start() {
  try {
    await connectDB(MONGODB_URI);
  } catch (err) {
    console.error('Failed to connect to MongoDB. Is it running?', err.message);
    console.error(`Attempted URI: ${redactUri(MONGODB_URI)}`);
  }

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Klean Compound API listening on http://localhost:${PORT}`);
  });
}

start();
