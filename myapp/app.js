const express = require('express');
const app = express();
app.use(express.json());

app.get('/trigger', async (req, res) => {
  const response = await fetch(process.env.N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Praveen', action: 'test' }),
  });
  const result = await response.text();
  res.send(`n8n replied: ${result}`);
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running!');
});