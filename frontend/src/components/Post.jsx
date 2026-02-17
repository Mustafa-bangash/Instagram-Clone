import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { Bookmark, MessageCircle, MoreHorizontal, Send } from "lucide-react";
import { Button } from "./ui/button";
import { FaRegHeart } from "react-icons/fa";
import CommentDialogue from "./CommentDialogue";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUserPost } from "@/redux/postSlice";

const Post = ({ indexNum, postVals }) => {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const { post } = useSelector((store) => store.post);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const [like, setLike] = useState(postVals.likes.includes(user._id) || false);
  const [likeCount, setLikeCount] = useState(post[indexNum].likes.length);

  const changeHandler = (e) => {
    const inputVal = e.target.value;

    if (inputVal.trim()) {
      setText(inputVal);
    } else {
      setText("");
    }
  };

  const deletePost = async (e) => {
    try {
      const resp = await axios.delete(
        `http://localhost:8000/api/v1/user/post/deleteposts/${post[indexNum]._id}`,
        { withCredentials: true },
      );
      const updatedPosts = post.filter(
        (val) => val?._id !== post[indexNum]?._id,
      );
      dispatch(setUserPost(updatedPosts));
      if (resp.data.success) {
        setColor("bg-green-400");
        toast.success(resp.data.message);
      }
    } catch (error) {
      toast.error(error.data.message || "unknown error");
    }
  };

  const likeOrDislike = async (e) => {
    try {
      const action = like ? "postunlike" : "addpostlikes";
      const likeResponse = await axios.post(
        `http://localhost:8000/api/v1/user/post/${action}/${post[indexNum]._id}`,
        {},
        { withCredentials: true },
      );
      const updateCount = like ? likeCount - 1 : likeCount + 1;
      if (likeResponse.data.success) {
        setLikeCount(updateCount);
        setLike(!like)
        // dispatch(setUserPost(post.likes[]))
        toast.success(likeResponse.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message || "unknown error");
    }
  };
  return (
    <div className="my-8 w-full max-w-sm mx-auto ">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage
              src={post[indexNum].author.profilePic}
              alt="post_image"
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <h1>{post[indexNum].author.userName}</h1>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <MoreHorizontal className="cursor-pointer" />
          </DialogTrigger>
          <DialogContent className="flex flex-col items-center text-sm text-center">
            <Button
              variant="ghost"
              className="cursor-pointer w-fit font-bold text-[#ED4956]"
            >
              unFollow
            </Button>
            <Button variant="ghost" className="cursor-pointer w-fit ">
              Add to favourite
            </Button>

            {user && user?._id === post[indexNum]?.author._id && (
              <Button
                onClick={deletePost}
                variant="ghost"
                className="cursor-pointer w-fit "
              >
                delete
              </Button>
            )}
          </DialogContent>
        </Dialog>
      </div>
      <img
        className="rounded-sm aspect-square object-cover w-full my-2"
        src={post[indexNum].image}
        alt="post-image"
      />

      <div className="flex gap-4 items-center justify-between">
        <div className="flex gap-4 items-center">
          <p>{likeCount}</p>
          <FaRegHeart
            onClick={likeOrDislike}
            className="w-5 h-5 cursor-pointer"
          />
          <MessageCircle onClick={() => setOpen(true)} className="w-5 h-5" />
          <Send className="w-5 h-5" />
        </div>

        <Bookmark />
      </div>
      <span className="font-medium block mb-5">{post[indexNum].likes}</span>
      <p>
        <span className="font-medium mr-2">
          {post[indexNum].author.userName}
        </span>
        {post[indexNum].caption}
      </p>
      <span className="text-gray-400 text-sm" onClick={() => setOpen(true)}>
        view all 10 comments
      </span>
      <CommentDialogue open={open} setOpen={setOpen} />
      <div className="flex justify-center items-center">
        <input
          onChange={changeHandler}
          type="text"
          value={text}
          placeholder="Add a comment"
          className="outline-none text-sm w-full"
        />

        {text && <span className="text-[#3BADF8]">post</span>}
      </div>
    </div>
  );
};

export default Post;
