// In-memory task storage
const tasks = [];

const Task = {
  async find(query = {}) {
    let filteredTasks = tasks;
    if (query.userId) {
      filteredTasks = tasks.filter(task => task.userId === query.userId);
    }
    return filteredTasks;
  },

  async findById(id) {
    return tasks.find(task => task._id === id);
  },

  async create(taskData) {
    const newTask = {
      _id: Date.now().toString(),
      userId: taskData.userId,
      title: taskData.title,
      description: taskData.description,
      status: taskData.status || "pending",
      priority: taskData.priority || "medium",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    tasks.push(newTask);
    return newTask;
  },

  async findByIdAndUpdate(id, updateData, options = {}) {
    const taskIndex = tasks.findIndex(task => task._id === id);
    if (taskIndex !== -1) {
      tasks[taskIndex] = { 
        ...tasks[taskIndex], 
        ...updateData, 
        updatedAt: new Date() 
      };
      return tasks[taskIndex];
    }
    return null;
  },

  async findByIdAndDelete(id) {
    const taskIndex = tasks.findIndex(task => task._id === id);
    if (taskIndex !== -1) {
      const deletedTask = tasks.splice(taskIndex, 1)[0];
      return deletedTask;
    }
    return null;
  }
};

module.exports = Task;
