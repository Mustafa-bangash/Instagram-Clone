import {
  Heart,
  Home,
  LogOut,
  MessageCircle,
  PlusSquare,
  Search,
  TrendingUp,
} from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import store from "../redux/store";
import { setAuthUser } from "@/redux/authSlice";
import { useDispatch } from "react-redux";
import CreatePost from "./CreatePost";

const Leftsidebar = () => {
  const { user } = useSelector((store) => store.auth);
 const [open, setOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logoutHandle = async()=>{
      try {
        const resp = await axios.get(
          "http://localhost:8000/api/v1/user/logout",
          { withCredentials: true },
        );
        if (resp.data.success) {
          dispatch(setAuthUser(null));
          navigate("/login");
          toast.success(resp.data.message);
        }
      } catch (error) {
        toast.error(error.response.data.message);
      }
  }
  const handleSubmit =  (ind) => {
    console.log(ind);
    if (ind == 7) {
     logoutHandle()
    }
    else if(ind == 5){
       setOpen(true)
    }
  };
  const sidebaritems = [
    {
      icon: <Home />,
      text: "Home",
    },
    {
      icon: <Search />,
      text: "Search",
    },
    {
      icon: <TrendingUp />,
      text: "Explore",
    },
    {
      icon: <MessageCircle />,
      text: "Messages",
    },
    {
      icon: <Heart />,
      text: "Notifications",
    },
    {
      icon: <PlusSquare />,
      text: "Create",
    },
    {
      icon: (
        <Avatar className="w-6 h-6">
          <AvatarImage src={user?.profilePicture} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      ),
      text: "Profile",
    },
    {
      icon: <LogOut />,
      text: "Logout",
    },
  ];

  return (
    <div className="fixed pt-4 border-r-2 min-h-189.5 border-gray-100">
      <div>
        <img
          className="w-13 pb-7 ml-6 mt-3"
          src="https://img.freepik.com/premium-vector/modern-badge-logo-instagram-icon_578229-124.jpg?semt=ais_hybrid&w=740&q=80"
          alt=""
        />
      </div>
      {sidebaritems.map((val, ind) => {
        return (
          <div
            onClick={(e) => handleSubmit(ind)}
            className="flex mb-8 rounded-lg items-center cursor-pointer mx-4 justify-between pl-4 pr-2 w-50 hover:bg-gray-100 h-12"
            key={ind}
          >
            <p>{val.icon}</p>
            <p>{val.text}</p>
          </div>
        );
      })}
      <CreatePost open={open} setOpen={setOpen}/>
    </div>
  );
};

export default Leftsidebar;
