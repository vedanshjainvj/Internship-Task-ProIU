import express from "express";
import upload from '../config/multer.config.js'
import asyncHandler from "../utilities/asyncHandler.js";
import tagController from "../controllers/tag.controller.js";
import postController from "../controllers/post.controller.js";

const router = express.Router();

// --------------- Add Post --------------- //
router.route("/add-post").post(upload.single("postImage"), asyncHandler(postController.addPostController));

// --------------- Get All Posts --------------- //
router.route("/posts").get(asyncHandler(postController.getAllPostsController));
router.route("/get-all-posts-pagination").get(asyncHandler(postController.getAllPostsController));
router.route("/get-all-post").get(asyncHandler(postController.getAllPost));

// --------------- Search Posts --------------- //
router.route("/posts/search").get(asyncHandler(postController.searchPostsController));

// --------------- Get Posts By Tags --------------- //
router.route("/posts/filter-by-tags").get(asyncHandler(postController.getPostsByTagsController));

// --------------- Add Tag --------------- //
router.route('/add-tag').post(asyncHandler(tagController.addTagController));

// --------------- Get All Tags --------------- //
router.route('/get-all-tags').get(asyncHandler(tagController.getAllTagsController));

export default router;