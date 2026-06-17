const User = require('../models/User');

const getCurrentUser = async (req, res) => {
  res.json(req.user);
};

const updateProfile = async (req, res) => {
  const updates = { name: req.body.name, bio: req.body.bio, avatar: req.body.avatar };
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
  res.json(user);
};

const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.json({ message: 'User deleted' });
};

module.exports = {
  getCurrentUser,
  updateProfile,
  deleteUser,
};
