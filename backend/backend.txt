// Import necessary libraries
const express = require('express');
const app = express();
app.use(express.json());

// Sample data storage
let tasks = {};

// Endpoint to set a due date for a task
app.post('/task/:id/setDueDate', (req, res) => {
    const { id } = req.params;
    const { dueDate } = req.body;
    if (tasks[id]) {
        tasks[id].dueDate = dueDate;
        res.status(200).send(Due date set for task ${id});
    } else {
        res.status(404).send('Task not found');
    }
});

// Endpoint to set a reminder for a task
app.post('/task/:id/setReminder', (req, res) => {
    const { id } = req.params;
    const { reminderDate } = req.body;
    if (tasks[id]) {
        tasks[id].reminderDate = reminderDate;
        res.status(200).send(Reminder set for task ${id});
    } else {
        res.status(404).send('Task not found');
    }
});

// Endpoint to assign a task to a collaborator
app.post('/task/:id/assign', (req, res) => {
    const { id } = req.params;
    const { collaboratorId } = req.body;
    if (tasks[id]) {
        tasks[id].collaboratorId = collaboratorId;
        res.status(200).send(Task ${id} assigned to collaborator ${collaboratorId});
    } else {
        res.status(404).send('Task not found');
    }
});

// Server setup
const PORT = 3000;
app.listen(PORT, () => {
    console.log(Server running on port ${PORT});
});