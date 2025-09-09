const User = require("../models/User");

const { jwtAuthMiddleware, generateToken } = require("../jwt");
// LOGIN USER
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
    if (!users || users.length === 0) {
       res.status(404).json({
         msg:"no users found"
       });
    } else {
      res.status(200).json(users);
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "An error occurred",
      details: error.message,
    });
  }
}
exports.loginUser = async (req, res) => {
  try {
    // extract username and password from body
    console.log(req.body);
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find the user in the database
    const user = await User.findOne({ email: email });
    
    // If user does not exists or password does not match
    if (!user || !(await User.comparePassword(password, user.password))) {
      return res.status(401).json({
        error: "Invalid username or password",
      });
    }

    // Store user ID in session
    req.session.userId = user._id;
    req.session.userEmail = user.email;

    const payload = {
        id: user._id,
        email: user.email
    }
    const token = generateToken(payload)
    
    // Set cookie for session management (backup)
    res.cookie('userToken', user.email, {
      httpOnly: true,
      secure: false, // Set to true in production
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    res.status(200).json({
      message: "Login successful",
      token: token,
      user: {
        id: user._id,
        email: user.email,
        name: user.email.split('@')[0]
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};  
// REGISTER USER
exports.registerUser = async (req, res) => {
  console.log(req.body);
  const {  email, password } = req.body;
  try {
    // check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        msg: "User already exists",
      });
    }
    savedUser = await User.create({ email, password });
      console.log(savedUser);
  
    res.status(201).json({
      message: "user registered successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "An error occurred while registering user",
      details: error.message,
    });
  }
};

// Get current user profile
exports.getCurrentUser = async (req, res) => {
  try {
    // Check session first
    if (req.session.userId) {
      const user = await User.findOne({ _id: req.session.userId });
      if (user) {
        return res.json({
          email: user.email,
          _id: user._id,
          name: user.email.split('@')[0]
        });
      }
    }

    // Fallback to cookie-based session
    const sessionId = req.cookies.userToken;
    if (sessionId) {
      const user = await User.findOne({ email: sessionId });
      if (user) {
        return res.json({
          email: user.email,
          _id: user._id,
          name: user.email.split('@')[0]
        });
      }
    }

    // No valid session found
    return res.status(401).json({
      error: "No valid session found"
    });
  } catch (error) {
    res.status(500).json({
      error: "An error occurred while fetching user profile",
      details: error.message
    });
  }
};