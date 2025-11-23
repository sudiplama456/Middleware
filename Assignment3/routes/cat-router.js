const express = require('express');
const router = express.Router();
const multer = require('multer');
const { postCat } = require('../controllers/cat-controller');

// Configure Multer to store uploaded files in uploads/
const upload = multer({ dest: 'uploads/' });

// POST route with Multer middleware
router.post('/', upload.single('file'), postCat);

module.exports = router;
