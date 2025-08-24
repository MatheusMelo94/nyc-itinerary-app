import express from 'express';
import { getPreferences, updatePreferences } from '../controllers/preferencesController.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authRequired, getPreferences);
router.put('/', authRequired, updatePreferences);

export default router;
