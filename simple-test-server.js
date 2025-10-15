const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!', port: PORT });
});

app.post('/api/academic', (req, res) => {
  console.log('Received marks data:', req.body);
  res.json({ success: true, message: 'Marks saved successfully!' });
});

app.get('/api/academic/student/:id', (req, res) => {
  console.log('Fetching marks for student:', req.params.id);
  res.json([]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});