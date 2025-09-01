const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

// Import your app from server.js
const app = require('../server'); // adjust if you export app in server.js

// Connect to a test database
beforeAll(async () => {
  jest.setTimeout(20000); // 20 seconds timeout
  await mongoose.connect('mongodb+srv://dtharanga023_db_user:j5Svay84VhmnYn1M@cluster0.wem2z5l.mongodb.net/mern-testing-test?retryWrites=true&w=majority');
});


// Clear database before each test
beforeEach(async () => {
  await Task.deleteMany({});
});

// Close database after tests
afterAll(async () => {
  await mongoose.connection.close();
});

describe('Task API', () => {
  test('POST /tasks -> should create a new task', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ description: 'Test Task' });

    expect(response.status).toBe(201);
    expect(response.body.description).toBe('Test Task');
    expect(response.body.completed).toBe(false);
  });

  test('GET /tasks -> should return all tasks', async () => {
    await Task.create({ description: 'Task 1' });
    await Task.create({ description: 'Task 2' });

    const response = await request(app).get('/tasks');
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(2);
  });

  test('PATCH /tasks/:id -> should toggle task completion', async () => {
    const task = await Task.create({ description: 'Toggle Task' });

    const response = await request(app).patch(`/tasks/${task._id}`);
    expect(response.status).toBe(200);
    expect(response.body.completed).toBe(true);

    const response2 = await request(app).patch(`/tasks/${task._id}`);
    expect(response2.body.completed).toBe(false);
  });

  test('DELETE /tasks/:id -> should delete a task', async () => {
    const task = await Task.create({ description: 'Delete Task' });

    const response = await request(app).delete(`/tasks/${task._id}`);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Task deleted successfully');

    const tasks = await Task.find();
    expect(tasks.length).toBe(0);
  });
});
