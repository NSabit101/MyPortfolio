import User from '../models/users.js';

export const userById = async (req, res, next, id) => {
  try {
    const user = await User.findById(id).select('-hashed_password -salt');
    if (!user) return res.status(404).json({ error: 'User not found' });
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({ error: 'Could not retrieve user' });
  }
};
