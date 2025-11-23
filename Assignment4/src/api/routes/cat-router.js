import express from 'express';
import { createThumbnail, upload } from '../../middlewares.js';
import { postCat } from '../controllers/cat-controller.js';

const catRouter = express.Router();

catRouter
  .route('/')
  .post(
    upload.single('cat'),
    createThumbnail,
    postCat
  );

export default catRouter;
