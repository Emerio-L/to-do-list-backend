var express = require('express');
var router = express.Router();

let goals = [
    { id_: 1, name: 'Goal 1', description: 'Description for Goal 1', duedate: '2024-07-01' },
    { id_: 2, name: 'Goal 2', description: 'Description for Goal 2', duedate: '2024-07-02' },
    { id_: 3, name: 'Goal 3', description: 'Description for Goal 3', duedate: '2024-07-03' }
];

router.get('/getGoals', (req, res) => {
  res.status(200).json(goals);
});

router.post('/addGoal', (req, res) => {
  const { name, description, duedate } = req.body;

  if (!name || !description || !duedate) {
    return res.status(400).json({ error: 'Parámetros incorrectos o faltantes' });
  }

  const newGoal = {
    id_: Math.floor(Math.random() * 1000) + 1,
    name,
    description,
    duedate
  };
  goals.push(newGoal);
  res.status(200).json(newGoal);
});

router.delete('/removeGoal/:id', (req, res) => {
  const goalId = parseInt(req.params.id);

  if (isNaN(goalId)) {
    return res.status(400).json({ error: 'ID de meta inválido' });
  }

  const goalExists = goals.some(goal => goal.id_ === goalId);
  if (!goalExists) {
    return res.status(400).json({ error: 'La meta no existe o el ID es incorrecto' });
  }

  goals = goals.filter(goal => goal.id_ !== goalId);
  res.status(200).json({ message: `Goal with id ${goalId} deleted` });
});

module.exports = router;
