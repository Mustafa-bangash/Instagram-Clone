import React from "react";
import Post from "./Post";
import { useSelector } from "react-redux";

const Posts = () => {
  const { post } = useSelector((store) => store.post);

  return (
    <div>
      {post?.map((val, ind) => (
        <Post indexNum={ind} postVals={val} />
      ))}
    </div>
  );
};

export default Posts;
