import React, { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import axios from "axios";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";

const Login = () => {
  const signInApiUrl = `http://localhost:8000/api/v1/user/login`;
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const getUserInput = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const signinHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(signInApiUrl, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAuthUser(res.data.user))
        toast.success(res.data.message);
        navigate('/')
        setInput({
          email: "",
          password: "",
        });
      }
    } catch (error) {
      console.log("Error: ", error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex items-center w-screen h-screen justify-center">
      <form
        onSubmit={signinHandler}
        action=""
        className="shadow-lg flex flex-col gap-5 p-8"
      >
        <div className="my-4">
          <h1 className="text-center font-bold text-xl">LOGO</h1>
          <p className="text-center text-sm">
            Signin to see photos and videos from your friends
          </p>
        </div>

        <div>
          <Label className="py-2 font-medium">Email</Label>
          <Input
            type="email"
            name="email"
            value={input.email}
            onChange={getUserInput}
            className="focus-visible:ring-transparent"
          />
        </div>
        <div>
          <Label className="py-2 font-medium">Password</Label>
          <Input
            type="password"
            name="password"
            value={input.password}
            onChange={getUserInput}
            className="focus-visible:ring-transparent"
          />
        </div>
        {
            loading ? (
            <Button>
                <Loader2 className="animate-spin mr-2"/>
                Please wait
            </Button>
            ):(
           <Button type="submit">SignIn</Button>
            )
        }
        
         <span>Don't have an account ? <Link to='/signup'>Signup</Link></span>
      </form>
    </div>
  );
};

export default Login;
