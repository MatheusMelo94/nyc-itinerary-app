import Itinerary from '../models/Itinerary.js';
import Activity from '../models/Activity.js';

const isOwner = (doc, user) =>
  doc.user.toString() === user.id.toString() || user.role === 'admin';

// POST /api/itineraries
export const createItinerary = async (req, res) => {
  try {
    const { title, startDate, endDate } = req.body;
    if (!title || !startDate || !endDate) {
      return res.status(400).json({ message: 'title, startDate, endDate are required' });
    }
    const itin = await Itinerary.create({ user: req.user.id, title, startDate, endDate, status: 'draft' });
    res.status(201).json(itin);
  } catch (e) {
    console.error('Create Itinerary Error:', e);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/itineraries
export const getMyItineraries = async (req, res) => {
  try {
    const itins = await Itinerary.find({ user: req.user.id }).sort({ updatedAt: -1 });
    res.json(itins);
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/itineraries/:id
export const getItinerary = async (req, res) => {
  try {
    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });
    res.json(itin);
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/itineraries/:id
export const updateItinerary = async (req, res) => {
  try {
    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });

    const allowed = ['title', 'startDate', 'endDate', 'status', 'metadata'];
    for (const key of allowed) {
      if (req.body[key] !== undefined) itin[key] = req.body[key];
    }
    await itin.save();
    res.json(itin);
  } catch (e) {
    console.error('Update Itinerary Error:', e);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/itineraries/:id
export const deleteItinerary = async (req, res) => {
  try {
    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });

    await itin.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (e) {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/itineraries/:id/items
export const addItem = async (req, res) => {
  try {
    const { activityId, date, order = 0, note, startTime, endTime } = req.body;
    if (!activityId || !date) return res.status(400).json({ message: 'activityId and date are required' });

    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });

    const activity = await Activity.findById(activityId).populate('location');
    if (!activity) return res.status(400).json({ message: 'Invalid activityId' });

    const snap = {
      title: activity.title,
      category: activity.category,
      price: activity.price,
      isIndoor: activity.isIndoor,
      coordinates: activity?.location?.coordinates?.coordinates,
    };

    itin.items.push({ activity: activity._id, date, order, note, startTime, endTime, snapshot: snap });
    await itin.save();
    res.status(201).json(itin);
  } catch (e) {
    console.error('Add Item Error:', e);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/itineraries/:id/items
export const removeItem = async (req, res) => {
  try {
    const { index } = req.body; // or accept { activityId, date }
    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });

    if (typeof index !== 'number' || index < 0 || index >= itin.items.length) {
      return res.status(400).json({ message: 'Invalid index' });
    }

    itin.items.splice(index, 1);
    await itin.save();
    res.json(itin);
  } catch (e) {
    console.error('Remove Item Error:', e);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/itineraries/:id/items/reorder
export const reorderItems = async (req, res) => {
  try {
    const { date, orders } = req.body; // [{ index, order }]
    const itin = await Itinerary.findById(req.params.id);
    if (!itin) return res.status(404).json({ message: 'Not found' });
    if (!isOwner(itin, req.user)) return res.status(403).json({ message: 'Forbidden' });

    for (const { index, order } of orders || []) {
      if (
        typeof index === 'number' &&
        index >= 0 &&
        index < itin.items.length &&
        itin.items[index].date === date
      ) {
        itin.items[index].order = order;
      }
    }
    await itin.save();
    res.json(itin);
  } catch (e) {
    console.error('Reorder Items Error:', e);
    res.status(500).json({ message: 'Server error' });
  }
};
