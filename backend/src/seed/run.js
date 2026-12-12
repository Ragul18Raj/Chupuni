/* npm run seed: checks the course data, then loads it into MongoDB */
import mongoose from 'mongoose';
import { config } from '../config.js';
import { connectDb, disconnectDb } from '../db.js';
import { CATALOG } from './catalog.js';
import { loadCatalog } from './load.js';
import { catalogStats, validateCatalog } from './validate.js';

const problems = validateCatalog(CATALOG);
if (problems.length) {
  console.error(`The course data has ${problems.length} problem(s); nothing was loaded:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

try {
  await connectDb(config.mongoUri);
} catch (err) {
  console.error(`Could not connect to MongoDB at ${config.mongoUri}: ${err.message}`);
  process.exit(1);
}

await mongoose.connection.syncIndexes();
const totals = await loadCatalog(CATALOG);
const stats = catalogStats(CATALOG);
console.log(`Seeded ${totals.courses} courses, ${totals.materials} study materials and ${totals.questions} questions into ${config.mongoUri}`);
console.log(`Study materials average ${stats.averageWords} words (shortest ${stats.minWords}).`);
await disconnectDb();
