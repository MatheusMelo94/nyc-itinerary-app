import express from 'express';
import Location from '../models/Location.js';
import Activity from '../models/Activity.js';

const router = express.Router();

// Create a new location
router.post('/locations', async (req, res) => {
  try {
    const location = await Location.create(req.body);
    res.status(201).json(location);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating location' });
  }
});

// Create a new activity linked to a location
router.post('/activities', async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating activity' });
  }
});

// Get all activities with populated location
router.get('/activities', async (req, res) => {
  try {

    const activities = await Activity.find().populate('location');
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching activities' });
  }
});

export default router;
