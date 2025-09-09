// Simple in-memory database for development
const users = [];
const tasks = [];

// Mock User model
const User = {
  findOne: (query) => {
    return Promise.resolve(users.find(user => 
      Object.keys(query).every(key => user[key] === query[key])
    ));
  },
  
  create: (userData) => {
    const newUser = { 
      _id: Date.now().toString(), 
      ...userData,
      createdAt: new Date()
    };
    users.push(newUser);
    return Promise.resolve(newUser);
  },

  findById: (id) => {
    return Promise.resolve(users.find(user => user._id === id));
  }
};

// Mock Task model
const Task = {
  find: (query = {}) => {
    let filteredTasks = tasks;
    if (query.userId) {
      filteredTasks = tasks.filter(task => task.userId === query.userId);
    }
    return Promise.resolve(filteredTasks);
  },

  findById: (id) => {
    return Promise.resolve(tasks.find(task => task._id === id));
  },

  create: (taskData) => {
    const newTask = {
      _id: Date.now().toString(),
      ...taskData,
      createdAt: new Date()
    };
    tasks.push(newTask);
    return Promise.resolve(newTask);
  },

  findByIdAndUpdate: (id, updateData) => {
    const taskIndex = tasks.findIndex(task => task._id === id);
    if (taskIndex !== -1) {
      tasks[taskIndex] = { ...tasks[taskIndex], ...updateData };
      return Promise.resolve(tasks[taskIndex]);
    }
    return Promise.resolve(null);
  },

  findByIdAndDelete: (id) => {
    const taskIndex = tasks.findIndex(task => task._id === id);
    if (taskIndex !== -1) {
      const deletedTask = tasks.splice(taskIndex, 1)[0];
      return Promise.resolve(deletedTask);
    }
    return Promise.resolve(null);
  }
};

module.exports = { User, Task };
