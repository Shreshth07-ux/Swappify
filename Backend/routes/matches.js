const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /api/matches/suggestions/:userId
router.get('/suggestions/:userId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.params.userId);
    
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { skillsOffered, skillsWanted } = currentUser;

    // The Logic: 
    // Find all OTHER users (_id: { $ne: currentUser._id })
    // WHERE their skillsOffered contains at least one of my skillsWanted (skillsOffered: { $in: skillsWanted })
    // AND their skillsWanted contains at least one of my skillsOffered (skillsWanted: { $in: skillsOffered })
    const matches = await User.find({
      _id: { $ne: currentUser._id },
      skillsOffered: { $in: skillsWanted },
      skillsWanted: { $in: skillsOffered }
    }).select('-password'); // Always omit passwords for matched user profiles!

    res.json(matches);
  } catch (error) {
    console.error('Error in /suggestions:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
