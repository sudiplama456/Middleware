const { addCat } = require('../models/cat-model');

exports.postCat = (req, res) => {
  console.log('Form data:', req.body);
  console.log('Uploaded file:', req.file);

  const newCat = addCat(req.body, req.file);

  res.status(201).json({
    message: 'Cat created successfully',
    data: newCat,
  });
};
