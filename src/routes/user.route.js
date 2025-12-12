// src/routes/user.routes.js
import { Router } from 'express';
import { authenticate, authorizeRoles } from '../core/middlewares/auth.middleware.js';

const router = Router();

router.get('/admin-only', authenticate, authorizeRoles('admin'), (req, res) => {
  res.json({ message: 'Welcome, admin!' });
});

export default router;
