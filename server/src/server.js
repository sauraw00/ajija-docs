import { env } from './config/env.js';
import mongoose from 'mongoose';
import app from './app.js';
import User from './models/User.js';

await mongoose.connect(env.MONGODB_URI);
for (const name of ['Saurabh', 'Priya', 'Alex']) {
  const email = `${name.toLowerCase()}@demo.com`;
  await User.updateOne({ email }, { name, email }, { upsert: true });
}
app.listen(env.PORT || 5000, () => console.log('Server ready'));
