import express from 'express';

import authRoutes from './auth.route.js';
import userRoutes from './user.route.js';

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).send('Server is running');
});

// Route bindings
router.use('/auth', authRoutes);
router.use('/users', userRoutes);

export default router;
