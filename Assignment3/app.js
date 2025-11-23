const express = require('express');
const app = express();

// For reading JSON + form fields (not files)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const catRouter = require('./routes/cat-router');

// Use cat router
app.use('/api/cat', catRouter);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
