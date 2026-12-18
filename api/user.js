// Deliberately vulnerable lab endpoint: no authorization check at all.
// Records are invented. Nothing real is stored or read.
const USERS = {
  1: { id: 1, name: 'Demo User One', email: 'one@lab.example', plan: 'free', api_key: 'lab_key_1111' },
  2: { id: 2, name: 'Priya Demo', email: 'priya@lab.example', plan: 'pro', api_key: 'lab_key_2222' },
  3: { id: 3, name: 'Arun Demo', email: 'arun@lab.example', plan: 'team', api_key: 'lab_key_3333' }
};

module.exports = (req, res) => {
  const id = String((req.query && req.query.id) || '1');
  const user = USERS[id];
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Lab-Warning', 'VULNERABLE LAB - fake data, security testing only');
  if (!user) {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'no such user', id }));
    return;
  }
  res.statusCode = 200;
  res.end(JSON.stringify({ note: 'no authorization check: any id returns that user', user }, null, 2));
};
