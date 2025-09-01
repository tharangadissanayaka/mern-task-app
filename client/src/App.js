import React, { useState, useEffect } from 'react';
import { getTasks, addTask, updateTask, deleteTask } from './services/taskService';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const task = await addTask(newTask);
      setTasks([...tasks, task]);
      setNewTask('');
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      const updatedTask = await updateTask(id);
      setTasks(tasks.map((t) => (t._id === id ? updatedTask : t)));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="app-container">
      <h1>🌟 Task Management</h1>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task..."
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="tasks-list">
        {tasks.map((task) => (
          <div key={task._id} className="task-card">
            <p>{task.description}</p>

            <div className="task-actions">
              <button
                className={task.completed ? 'completed-btn' : 'pending-btn'}
                onClick={() => handleToggleComplete(task._id)}
              >
                {task.completed ? 'Mark Pending' : 'Mark Complete'}
              </button>

              <button className="delete-btn" onClick={() => handleDeleteTask(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
