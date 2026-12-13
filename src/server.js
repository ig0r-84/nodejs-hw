import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

import notesRoutes from './routes/notesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { errors } from 'celebrate';
import cookieParser from 'cookie-parser';

// dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
//дозволяє серверу читати cookies (кукі) із запиту користувача.
app.use(cookieParser());
app.use(express.json());
app.use(logger);

// Routes
app.use(notesRoutes);
app.use(userRoutes);
// Підключаємо маршрути авторизації (реєстрація та вхід користувача)
app.use(authRoutes);

// Middleware для неіснуючих маршрутів (404)
app.use(notFoundHandler);
// обробка помилок celebrate (вадыдація)
app.use(errors());

// Middleware для обробки помилок
app.use(errorHandler);

// Підключення до MongoDB та запуск сервера
await connectMongoDB();

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
