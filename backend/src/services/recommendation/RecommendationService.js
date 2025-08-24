import Activity from '../../models/Activity.js';

const scoreActivity = (activity, preferences) => {
  let score = 0;

  // Interest match
  if (preferences.interests.includes(activity.category)) {
    score += 3;
  }

  // Budget friendliness
  if (activity.price <= preferences.budget.max) {
    score += 2;
  }

  // Group size adjustment (optional)
  if (preferences.groupSize > 2 && activity.category === 'entertainment') {
    score += 1;
  }

  // Add more scoring rules later (e.g., proximity, weather)

  return score;
};

const getRankedActivities = async (preferences) => {
  const activities = await Activity.find().populate('location');

  const scored = activities.map((activity) => ({
    ...activity.toObject(),
    score: scoreActivity(activity, preferences),
  }));

  return scored
    .filter((a) => a.score > 0)      // Filter out bad matches
    .sort((a, b) => b.score - a.score) // Sort descending
    .slice(0, 10);                     // Top 10
};

export default {
  getRankedActivities
};
