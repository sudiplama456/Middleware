import { addCat } from "../models/cat-model.js";

const postCat = (req, res) => {
  console.log("Form fields:", req.body);
  console.log("Uploaded:", req.file);

  const cat = addCat({
    title: req.body.title,
    user_id: req.body.user_id,
    filename: req.file.filename,
    thumbnail: req.file.thumbnail // added by middleware
  });

  res.status(201).json({ message: "Cat added", cat });
};

export { postCat };
