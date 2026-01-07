import express from 'express';
import { registerUser, loginUser, getProfile } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = express.Router();

router.post('/create', createBlog); 
router.get('/list',listBlogs);

