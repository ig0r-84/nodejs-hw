import { celebrate } from 'celebrate';
import { Router } from 'express';
import {
  loginUserSchema,
  registerUserSchema,
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validations/authValidation.js';
import {
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
  requestResetEmail,
  resetPassword,
} from '../controllers/authController.js';

// Маршрути
const router = Router();

// Маршрут для реєстрації
router.post('/auth/register', celebrate(registerUserSchema), registerUser);
// Маршрут для логіну
router.post('/auth/login', celebrate(loginUserSchema), loginUser);
// Маршрут для логауту
router.post('/auth/logout', logoutUser);
// Маршрут для оновлення сесії
router.post('/auth/refresh', refreshUserSession);
router.post(
  '/auth/request-reset-email',
  celebrate(requestResetEmailSchema),
  requestResetEmail,
);

router.post(
  '/auth/reset-password',
  celebrate(resetPasswordSchema),
  resetPassword,
);
export default router;
