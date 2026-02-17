import express from 'express';
import upload from '../middlewares/multer.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { addComment, addPost, addpostLike, bookMarkPost, deletePost, getAllComments, getALLPosts, getUserPosts, postUnLike } from '../controllers/post.controller.js';
const router = express.Router();


router.route("/addpost").post(isAuthenticated, upload.single('image'), addPost);
router.route("/getposts").get( getALLPosts);
router.route("/getuserposts").get(isAuthenticated, getUserPosts);
router.route("/addpostlikes/:id").post(isAuthenticated, addpostLike);
router.route("/postunlike/:id").post(isAuthenticated, postUnLike);
router.route("/addcomment/:id").post(isAuthenticated, addComment);
router.route("/getallcomments/:id").get(getAllComments);
router.route("/deleteposts/:id").delete(isAuthenticated, deletePost);
router.route("/bookmarkpost/:id").get(isAuthenticated, bookMarkPost);

export default router