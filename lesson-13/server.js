import express from 'express';

import swaggerUi from 'swagger-ui-express';
import openapi from './openapi.json' with { type: 'json' };

const app = express();
app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

const AUTH_USER = 'user1@abc.com';
const AUTH_PASS = 'p@ssw0rd!';
// curl -u 'user1@abc.com:p@ssw0rd!' localhost:3000/users

function basicAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, encoded] = header.split(' ');
  console.log(scheme, encoded)
  if (scheme === 'Basic' && encoded) {
    const decoded = Buffer.from(encoded, 'base64').toString();
    const i = decoded.indexOf(':');
    if (decoded.slice(0, i) === AUTH_USER && decoded.slice(i + 1) === AUTH_PASS) {
      return next();
    }
  }
  res.set('WWW-Authenticate', 'Basic realm="users"');
  res.status(401).json({ error: 'Unauthorized' });
}

app.use('/users', basicAuth);

let nextId = 3;
let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// GET all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET one user
app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// POST create user
app.post('/users', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const user = { id: nextId++, name };
  users.push(user);
  res.status(201).json(user);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!users.some((u) => u.id === id)) {
    return res.status(404).json({ error: 'User not found' });
  }
  users = users.filter((u) => u.id !== id);
  res.status(204).end();
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
