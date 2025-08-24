import UserPreferences from '../models/UserPreferences.js';
import RecommendationService from '../services/recommendation/RecommendationService.js';

export const getRecommendations = async (req, res) => {
  try {
    const preferences = await UserPreferences.findOne({ user: req.user.id });
    if (!preferences) {
      return res.status(404).json({ message: 'User preferences not found' });
    }

    const recommended = await RecommendationService.getRankedActivities(preferences);
    res.json(recommended);
  } catch (err) {
    console.error('Recommendation Error:', err);
    res.status(500).json({ message: 'Failed to generate recommendations' });
  }
};
