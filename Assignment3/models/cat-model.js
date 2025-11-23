let cats = [];

exports.addCat = (data, file) => {
  const newCat = {
    id: cats.length + 1,
    title: data.title,
    user_id: data.user_id,
    filename: file.filename,  // Multer-generated hashed filename
  };

  cats.push(newCat);
  return newCat;
};
