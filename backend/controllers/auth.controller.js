const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// REGISTER (Employee only)
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    // check existing user
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    await User.create({
      username,
      password: hashedPassword,
      role: "EMPLOYEE"
    });

    return res.status(201).json({
      message: "User registered successfully"
    });

  } catch (err) {
    return res.status(500).json({ message: err.message+"this is a test message" });
  }
};



// LOGIN (Employee + Admin)
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 🔥 ADMIN LOGIN (hardcoded)
    if (username === "admin" && password === "admin") {
      const token = jwt.sign(
        { role: "ADMIN" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.status(200).json({ token });
    }

    // EMPLOYEE LOGIN
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({ token });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};