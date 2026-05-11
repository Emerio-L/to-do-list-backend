var express = require('express');
var router = express.Router();

let users = [
    { id_: 1, name: 'User 1', email: 'user1@example.com' },
    { id_: 2, name: 'User 2', email: 'user2@example.com' }
];

router.get('/getUsers', (req, res) => {
  res.status(200).json(users);
});

router.post('/addUser', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Parámetros incorrectos o faltantes' });
  }

  const newUser = {
    id_: Math.floor(Math.random() * 1000) + 1,
    name,
    email
  };
  users.push(newUser);
  res.status(200).json(newUser);
});

router.delete('/removeUser/:id', (req, res) => {
  const userId = parseInt(req.params.id);

  if (isNaN(userId)) {
    return res.status(400).json({ error: 'ID de usuario inválido' });
  }

  const userExists = users.some(user => user.id_ === userId);
  if (!userExists) {
    return res.status(400).json({ error: 'El usuario no existe o el ID es incorrecto' });
  }

  users = users.filter(user => user.id_ !== userId);
  res.status(200).json({ message: `User with id ${userId} deleted` });
});

module.exports = router;
