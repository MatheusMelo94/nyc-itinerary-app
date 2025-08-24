import express from 'express';
import {
  createItinerary,
  getMyItineraries,
  getItinerary,
  updateItinerary,
  deleteItinerary,
  addItem,
  removeItem,
  reorderItems,
} from '../controllers/itineraryController.js';
import { authRequired } from '../middleware/auth.js';

const router = express.Router();
router.use(authRequired);

router.post('/', createItinerary);
router.get('/', getMyItineraries);
router.get('/:id', getItinerary);
router.put('/:id', updateItinerary);
router.delete('/:id', deleteItinerary);
router.post('/:id/items', addItem);
router.delete('/:id/items', removeItem);
router.put('/:id/items/reorder', reorderItems);

export default router;
