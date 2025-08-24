import UserPreferences from '../models/UserPreferences.js';


export const getPreferences = async (req, res) => {
  try {
    const prefs = await UserPreferences.findOne({ user: req.user.id });

    if (!prefs) {
      return res.status(404).json({ message: 'Preferences not found' });
    }

    res.json(prefs);
  } catch (err) {
    console.error('Get Preferences Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updatePreferences = async (req, res) => {
  try {
    const {
      interests,
      budget,
      mobility,
      groupSize,
      englishLevel,
      groupEnglishLevel,
      travelCompanions
    } = req.body;

    const updated = await UserPreferences.findOneAndUpdate(
      { user: req.user.id },
      {
        $set: {
          interests,
          budget,
          mobility,
          groupSize,
          englishLevel,
          groupEnglishLevel,
          travelCompanions
        },
        $setOnInsert: {
          user: req.user.id
        }
      },
      {
        new: true,
        upsert: true
      }
    );

    res.json(updated);
  } catch (err) {
    console.error('Update Preferences Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

  
