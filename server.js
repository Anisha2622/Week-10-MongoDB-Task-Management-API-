const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');

dotenv.config();

// ✅ Create app FIRST
const app = express();

// ✅ Middleware
app.use(express.json());

// ✅ Connect DB
connectDB();

// ✅ Import files
const auth = require('./src/middleware/auth');
const taskController = require('./src/controllers/taskController');
const userController = require('./src/controllers/userController');

// ✅ User Routes
app.post('/api/register', userController.register);
app.post('/api/login', userController.login);

// ✅ Task Routes
app.post('/api/tasks', auth, taskController.createTask);
app.get('/api/tasks', auth, taskController.getTasks);
app.get('/api/tasks/:id', auth, taskController.getTaskById);
app.put('/api/tasks/:id', auth, taskController.updateTask);
app.delete('/api/tasks/:id', auth, taskController.deleteTask);

// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});