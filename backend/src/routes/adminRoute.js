import { Router } from 'express';
import { protectRoute, requireAdmin } from '../middlewares/authMiddleware.js';
import {
  checkAdmin,
  createAlbum,
  createSong,
  deleteAlbum,
  deleteSong,
} from '../controllers/adminController.js';

const router = Router();

// router.use(protectRoute, requireAdmin);

router.get('/check', protectRoute, requireAdmin, checkAdmin);

router.post('/songs', protectRoute, requireAdmin, createSong);
router.delete('/songs/:id', protectRoute, requireAdmin, deleteSong);

router.post('/albums', protectRoute, requireAdmin, createAlbum);
router.delete('/albums/:id', protectRoute, requireAdmin, deleteAlbum);

export default router;
