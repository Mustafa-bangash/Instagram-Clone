import { setUserPost } from "@/redux/postSlice";
import axios from "axios";
import React, { useState,useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAllPosts = () => {
    const dispatch = useDispatch()
    
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const postData = await axios.get(
          "http://localhost:8000/api/v1/user/post/getposts",
          { withCredentials: true },
        );
        if (postData.data.success) {
          
          dispatch(setUserPost(postData.data.posts))
        }
       
      } catch (error) {
        console.log(error || "something went wrong");
      }
    };
    fetchPosts()
  }, [dispatch]);
};

export default useGetAllPosts;
