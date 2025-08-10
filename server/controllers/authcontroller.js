import User from '../models/users.js';
import jwt from 'jsonwebtoken';
import { expressjwt } from 'express-jwt';
import dotenv from 'dotenv';

dotenv.config();

const jwtSecret = process.env.JWT_SECRET || 'yoursecretkey';

// Signin controller
export const signin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'User not found' });

    if (!user.authenticate(password))
      return res.status(401).json({ error: "Email and password don't match" });

    // Generate token with user id and secret
    const token = jwt.sign({ _id: user._id }, jwtSecret, { expiresIn: '1d' });

    // Set cookie
    res.cookie('t', token, { expire: new Date() + 9999 });

    // Return response with token and user info (except password)
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    return res.status(500).json({ error: 'Could not sign in' });
  }
};

// Signout controller
export const signout = (req, res) => {
  res.clearCookie('t');
  res.json({ message: 'Signed out successfully' });
};

// Middleware to require signin with valid JWT token
export const requireSignin = expressjwt({
  secret: jwtSecret,
  algorithms: ['HS256'],
  userProperty: 'auth'
});

// Middleware to check user authorization (e.g. user can only update their own profile)
export const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && req.profile._id.toString() === req.auth._id;
  if (!authorized) {
    return res.status(403).json({ error: 'User is not authorized' });
  }
  next();
};
