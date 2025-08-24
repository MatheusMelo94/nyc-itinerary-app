import express from 'express';
import { getRecommendations } from '../controllers/recommendationController.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authRequired, getRecommendations);

export default router;
