// Deliberately weak redirect endpoint.
// The allowlist is what keeps this lab from being usable for real phishing:
// only example.com / example.org are accepted as destinations.
const ALLOWED = ['example.com', 'example.org', 'www.example.com', 'www.example.org'];

module.exports = (req, res) => {
  const next = String((req.query && req.query.next) || '');
  let target;
  try {
    target = new URL(next);
  } catch (e) {
    res.statusCode = 400;
    res.end('bad next parameter');
    return;
  }
  const host = target.hostname.toLowerCase();
  if (!ALLOWED.includes(host) || !/^https?:$/.test(target.protocol)) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('lab restriction: destination must be example.com or example.org');
    return;
  }
  res.statusCode = 302;
  res.setHeader('Location', target.toString());
  res.end();
};
