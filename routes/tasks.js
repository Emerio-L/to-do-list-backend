var express = require('express');
var router = express.Router();

let tasks = [
    { id_: 1, name: 'Task 1', description: 'Description for Task 1', duedate: '2024-07-01' },
    { id_: 2, name: 'Task 2', description: 'Description for Task 2', duedate: '2024-07-02' },
    { id_: 3, name: 'Task 3', description: 'Description for Task 3', duedate: '2024-07-03' }
];

router.get('/getTasks', (req, res) => {
  res.status(200).json(tasks);
});

router.post('/addTask', (req, res) => {
  const { name, description, duedate } = req.body;

  if (!name || !description || !duedate) {
    return res.status(400).json({ error: 'Parámetros incorrectos o faltantes' });
  }

  const newTask = {
    id_: Math.floor(Math.random() * 1000) + 1,
    name,
    description,
    duedate
  };
  tasks.push(newTask);
  res.status(200).json(newTask);
});

router.delete('/removeTask/:id', (req, res) => {
  const taskId = parseInt(req.params.id);

  if (isNaN(taskId)) {
    return res.status(400).json({ error: 'ID de tarea inválido' });
  }

  const taskExists = tasks.some(task => task.id_ === taskId);
  if (!taskExists) {
    return res.status(400).json({ error: 'La tarea no existe o el ID es incorrecto' });
  }

  tasks = tasks.filter(task => task.id_ !== taskId);
  res.status(200).json({ message: `Task with id ${taskId} deleted` });
});

module.exports = router;
