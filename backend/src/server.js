import { createApp } from './app.js';
import { config } from './config.js';
import { connectDb } from './db.js';

try {
  await connectDb(config.mongoUri);
} catch (err) {
  console.error(`Could not connect to MongoDB at ${config.mongoUri}\n${err.message}`);
  console.error('Start MongoDB, or set MONGODB_URI in backend/.env (see .env.example).');
  process.exit(1);
}

/* Express 5 calls this for a failed start too, with the error */
createApp().listen(config.port, err => {
  if (err) {
    console.error(err.code === 'EADDRINUSE'
      ? `Port ${config.port} is already in use. Stop the other program, or set PORT in backend/.env.`
      : `Could not start the API: ${err.message}`);
    process.exit(1);
  }
  console.log(`Chupuni API on http://localhost:${config.port}/api (database: ${config.mongoUri})`);
});
