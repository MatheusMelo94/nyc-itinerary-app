import Activity from '../models/Activity.js';
import Location from '../models/Location.js';

export const searchActivities = async (req, res) => {
  try {
    const { category, near, budgetMax, radius = 2000 } = req.query;

    const query = {};

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by max price
    if (budgetMax) {
      query.price = { $lte: parseFloat(budgetMax) };
    }

    // Proximity filter (geospatial)
    if (near) {
      const coords = near.split(',').map(Number);
      let lat, lng;
      
      // Handle different coordinate formats
      if (coords.length === 2) {
        // If first number is negative and large (longitude), assume format is [lng, lat]
        if (coords[0] < -70) {
          [lng, lat] = coords;
        } else {
          // Otherwise assume format is [lat, lng]
          [lat, lng] = coords;
        }
      }

      // Find locations near the point
      const nearbyLocations = await Location.find({
        coordinates: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [lng, lat] // Note: GeoJSON = [lng, lat]
            },
            $maxDistance: parseInt(radius)
          }
        }
      }).select('_id');

      const locationIds = nearbyLocations.map(loc => loc._id);
      query.location = { $in: locationIds };
    }

    // Find matching activities
    const activities = await Activity.find(query).populate('location');

    res.json(activities);
  } catch (err) {
    console.error('Search Error:', err);
    res.status(500).json({ message: 'Server error during search.' });
  }
};
