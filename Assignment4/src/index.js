import express from 'express';
import catRouter from './api/routes/cat-router.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/cats', catRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Thumbnail API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});