import express from 'express';
import { searchActivities } from '../controllers/activityController.js';

const router = express.Router();

router.get('/search', searchActivities);

export default router;
