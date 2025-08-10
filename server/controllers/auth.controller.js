import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Example user database (replace with real DB later)
let users = [
  { id: 1, username: "admin", password: bcrypt.hashSync("123456", 8) }
];

// Sign In
export const signin = (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const passwordIsValid = bcrypt.compareSync(password, user.password);
  if (!passwordIsValid) return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user.id }, "SECRET_KEY", { expiresIn: "1h" });

  res.json({
    id: user.id,
    username: user.username,
    accessToken: token
  });
};

// Sign Out
export const signout = (req, res) => {
  res.json({ message: "User signed out successfully" });
};
