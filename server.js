import express from 'express';
import appRouter from './app.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ Middleware (sab request ke liye)
app.use(express.json()); // body parser (application/json)
app.use(express.urlencoded({ extended: true })); // body parser (form data)
app.use(cookieParser());

// ✅ Routes
app.use('/api/v1', appRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
