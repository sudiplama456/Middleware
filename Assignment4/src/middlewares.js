import sharp from "sharp";
import path from "path";
import multer from "multer";

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

const createThumbnail = async (req, res, next) => {
  if (!req.file) {
    next();
    return;
  }

  console.log(req.file.path);

  try {
    // Get the original file path and create thumbnail path
    const originalPath = req.file.path;
    const ext = path.extname(originalPath);
    const baseName = path.basename(originalPath, ext);
    const dirName = path.dirname(originalPath);
    const thumbPath = path.join(dirName, `${baseName}_thumb.png`);

    // Create 160x160 thumbnail using sharp
    await sharp(originalPath)
      .resize(160, 160, {
        fit: 'cover',
        position: 'center'
      })
      .png()
      .toFile(thumbPath);

    console.log('Thumbnail created:', thumbPath);

    // Add thumbnail filename to req.file for the controller
    req.file.thumbnail = `${baseName}_thumb.png`;

    next();
  } catch (error) {
    console.error('Error creating thumbnail:', error);
    next(error);
  }
};

export { createThumbnail, upload };
