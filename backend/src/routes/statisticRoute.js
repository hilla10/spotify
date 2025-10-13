import { Router } from 'express';
import { protectRoute, requireAdmin } from '../middlewares/authMiddleware.js';
import { getStats } from '../controllers/StatisticController.js';

const router = Router();

router.get('/', protectRoute, requireAdmin, getStats);

export default router;
