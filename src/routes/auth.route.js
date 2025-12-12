import { Router } from 'express';
import { login, refreshToken, register } from '../controllers/auth.controller.js';
import { validate } from '../core/middlewares/validate.js';
import { loginSchema, registerSchema } from '../core/validations/auth.validation.js';

const router = Router();

router.post('/register', validate(registerSchema), register);

router.post('/login', validate(loginSchema), login);
// Refresh token route
router.post('/refresh', refreshToken);

export default router;
