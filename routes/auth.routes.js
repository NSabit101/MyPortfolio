import express from 'express';
import { signin, signout } from '../server/controllers/auth.controller.js';
import { verifyToken } from '../middlewares/authJwt.js';

const router = express.Router();

router.post("/auth/signin", signin);
router.get("/auth/signout", signout);

// Example protected route
router.get("/protected", verifyToken, (req, res) => {
  res.json({ message: "This is protected content", userId: req.userId });
});

export default router;
