import createHttpError from 'http-errors';
import { Session } from '../models/session.js';
import { User } from '../models/user.js';

export const authenticate = async (req, res, next) => {
  const { sessionId, accessToken } = req.cookies;

  // Перевіряємо наявність accessToken і sessionId
  if (!sessionId || !accessToken) {
    throw createHttpError(401, 'Missing access token');
  }

  // Шукаємо сесію за accessToken і sessionId
  const session = await Session.findOne({ _id: sessionId, accessToken });
  // Перевіряємо, чи існує сесія
  if (!session) {
    throw createHttpError(401, 'Session not found');
  }
  // Перевіряємо термін дії accessToken
  const isTokenExpired = session.accessTokenValidUntil < new Date();
  if (isTokenExpired) {
    throw createHttpError(401, 'Access token expired');
  }

  //Шукаємо користувача за userId
  const user = await User.findOne({ _id: session.userId });
  //Якщо користувача не знайдено
  if (!user) {
    throw createHttpError(401);
  }
  // Додаємо користувача до запиту
  req.user = user;

  //Передаємо управління наступному middleware
  next();
};
