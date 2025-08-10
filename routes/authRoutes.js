import express from 'express';
import { signin, signout, requireSignin } from '../controllers/authController.js';
import { userById } from '../controllers/userController.js';

const router = express.Router();

router.param('userId', userById);
router.post('/auth/signin', signin);
router.get('/auth/signout', signout);

// Example of a protected route
router.get('/auth/protected', requireSignin, (req, res) => {
  res.json({ message: 'You have access to this protected route', user: req.auth });
});

export default router;
