import sharp from "sharp";
import cloudinary from "../utils/cloudinary.js";

import User from "../models/user.model.js";
import Post from "../models/post.model.js";
import { populate } from "dotenv";
import Comments from "../models/comment.model.js";

export const addPost = async (req, res) => {
  try {
    const { caption } = req.body;
    const image = req.file;
    const authorId = req.id;

    if (!image) {
      return res.status(400).json({
        message: "image required",
        success: false,
      });
    }
    const optimizedImageBuffer = await sharp(image.buffer)
      .resize({ width: 800, height: 800, fit: "inside" })
      .toFormat("jpeg", { quality: 80 })
      .toBuffer();

    const fileUri = `data:image/jpeg;base64,${optimizedImageBuffer.toString("base64")}`;

    const cloudResponse = await cloudinary.uploader.upload(fileUri);

    const post = await Post.create({
      caption,
      image: cloudResponse.secure_url,
      author: authorId,
    });

    const user = await User.findById(authorId);

    if (user) {
      user.posts.push(post._id);
      await user.save();
    }
    await post.populate({ path: "author", select: "-password" });

    return res.status(200).json({
      message: "New post added",
      success: true,
      post,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const getALLPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({ path: "author", select: "userName profilePic" })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select: "userName profilePic" },
      });

    return res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const authorId = req.id;
    const posts = await Post.find({ author: authorId })
      .sort({ createdAt: -1 })
      .populate({ path: "author", select: "userName, profilePic" })
      .populate({
        path: "comments",
        sort: { createdAt: -1 },
        populate: { path: "author", select: "userName, profilePic" },
      });

    return res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const addpostLike = async (req, res) => {
  try {
    const likekrnaywaala = req.id;
    const postId = req.params.id;
    const post = await Post.findById(postId);
    if (!post)
      return res
        .status(400)
        .json({ message: "post not found", success: false });

    await post.updateOne({ $addToSet: { likes: likekrnaywaala } });
    await post.save();
    //import socketio for real time notification
    return res.status(200).json({
      message: "post liked",
      success: true,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const postUnLike = async (req, res) => {
  try {
    const likekrnaywaala = req.id;
    const postId = req.params.id;
    const post = await Post.findById(postId);
    if (!post)
      return res
        .status(400)
        .json({ message: "post not found", success: false });

    await post.updateOne({ $pull: { likes: likekrnaywaala } });
    await post.save();
    //import socketio for real time notification
    return res.status(200).json({
      message: "post unliked",
      success: true,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const addComment = async (req, res) => {
  try {
    const commentKrnayWaala = req.id;
    const postId = req.params.id;
    const {text} = req.body;
    const post = await Post.findById(postId);
    if (!text) {
      return res.status(400).json({
        message: "please insert some text",
        success: false,
      });
    }
    const comment = await Comments.create({
      text,
      author: commentKrnayWaala,
      post: postId,
    })
    await comment.populate({
      path: "author",
      select: "userName, profilePic",
    });
    await post.comments.push(comment._id);
    await post.save();

    return res.status(201).json({
      message: "comment added",
      comment,
      success: true,
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const getAllComments = async (req, res) => {
  try {
    const postId = req.params.id;
    const comments = await Comments.find({ post: postId }).populate(
      "author",
      "userName, profilePic",
    );

    if (!comments) {
      return res
        .status(400)
        .json({ message: "No comments found for this post", success: false });
    }
    return res.status(200).json({ comments, success: true });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export const deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.id;
    const findpost = await Post.findById(postId);
    if (!findpost) {
      return res.status(404).json({
        message: "post not found",
        success: false,
      });
    }
    if (findpost.author.toString() !== userId) {
      return res.status(403).json({
        message: "you are not authorized to delete this post",
        success: false,
      });
    }
    await Post.findByIdAndDelete(postId);
    const user  = await User.findById(userId);
    user.posts = user.posts.filter((id)=> id.toString() !== postId);
    await user.save();

    await Comments.deleteMany({post:postId})
    return res.status(200).json({
      message: 'post successfully deleted',
      success: true
    })
   
  } catch (error) {
    console.log('Error: ', error);
    
  }
};

export const bookMarkPost  = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.id;
    const post = await Post.findById(postId);
    const user = await User.findById(userId);
    if(!post)return res.status(404).json({message:"post not exist", success:false})

    if(user.bookmarks.includes(post._id)){
    await user.updateOne({$pull:{bookmarks:post._id}})
    await user.save();
      return res.status(200).json({
        type:"unsaved",
        message: 'post removed from the bookmark',
        success: true,
      })
    }
    else{
      await user.updateOne({$addToSet:{bookmarks:post._id}})
    await user.save();
      return res.status(200).json({
        type:"saved",
        message: 'post bookmarked',
        success: true,
      })
    }
    
  } catch (error) {
    console.log('Error: ', error);
    
  }
}