const bcrypt = require("bcrypt");

// In-memory user storage with default test user
const users = [];

// Add a default test user for development
(async () => {
  const testUser = {
    _id: "test-user-123",
    email: "test@example.com",
    password: await bcrypt.hash("password123", 10),
    createdAt: new Date()
  };
  users.push(testUser);
  console.log("✅ Default test user created: test@example.com / password123");
})();

const User = {
  async findOne(query) {
    return users.find(user => 
      Object.keys(query).every(key => user[key] === query[key])
    );
  },

  async find(query = {}) {
    if (Object.keys(query).length === 0) {
      return users;
    }
    return users.filter(user => 
      Object.keys(query).every(key => user[key] === query[key])
    );
  },

  async create(userData) {
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    
    const newUser = {
      _id: Date.now().toString(),
      email: userData.email,
      password: hashedPassword,
      createdAt: new Date()
    };
    
    users.push(newUser);
    return newUser;
  },

  async findById(id) {
    return users.find(user => user._id === id);
  }
};

// Add comparePassword method to user objects
User.comparePassword = async function(userPassword, hashedPassword) {
  try {
    const isMatch = await bcrypt.compare(userPassword, hashedPassword);
    return isMatch;
  } catch (err) {
    throw err;
  }
};

module.exports = User;

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2YzRiNGFkN2E5YzNhMDAyYTM5M2Y4ZiIsImVtYWlsIjoiY0BnbWFpbC5jb20iLCJpYXQiOjE3MjQxNjczNzZ9.84KK3LoRbsw3qy2reoLx9GlV6RY92UTlv5xM8a7C3w4