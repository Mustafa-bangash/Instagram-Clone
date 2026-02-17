import React, { useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader } from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { readFileDataUrl } from "@/lib/utils";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import axios, { Axios } from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setUserPost } from "@/redux/postSlice";

const CreatePost = ({ open, setOpen }) => {
  const imageRef = useRef();
  const [file, setFile] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(store=> store.auth)
  const {post} = useSelector(store=> store.post)

   const dispatch = useDispatch()
   
  const filechangehandler = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const dataUrl = await readFileDataUrl(file);
      setImagePreview(dataUrl);
    }
  };
  const handleCaption = (e) => {
    setCaption(e.target.value);
  };
  const createPostHandler = async (e) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("image", file);
      const apiUrl = await axios.post(
        "http://localhost:8000/api/v1/user/post/addpost",
        formData,

        { withCredentials: true },
      );

      if (apiUrl.data.success) {
        dispatch(setUserPost([apiUrl.data.post, ...post]))
        toast.success(apiUrl.data.message);
        setCaption("");
        setImagePreview("");
        setOpen(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={open}>
        <DialogContent onInteractOutside={() => setOpen(false)}>
          <DialogHeader className="text-center font-semibold">
            Create new post
          </DialogHeader>
          <div className="flex gap-3 items-center">
            <Avatar>
              <AvatarImage src={user.profilePicture} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <h1 className="font-semibold text-xs">{user.userName}</h1>
            <span className="text-gray-600 text-xs">bio here...</span>
          </div>
          <Textarea
            onChange={handleCaption}
            value={caption}
            className="focus-visible:ring-transparent border-none"
            placeholder="write a caption"
          />
          {imagePreview && (
            <div className="w-full h-64 flex justify-center align-middle ">
              <img
                src={imagePreview}
                alt=""
                className="object-cover  w-64 rounded-md"
              />
            </div>
          )}
          <input
            ref={imageRef}
            className="hidden"
            type="file"
            onChange={filechangehandler}
          />
          <Button
            onClick={() => imageRef.current.click()}
            className="w-fit mx-auto bg-[#127fc8] hover:bg-[#0b5e96]"
          >
            Select from computer{" "}
          </Button>
          {imagePreview &&
            (loading ? (
              <Button>
                <Loader2 className="w-4 h-2 mr-2 animate-spin" />
                please wait
              </Button>
            ) : (
              <Button type="submit" onClick={createPostHandler}>
                {" "}
                Post{" "}
              </Button>
            ))}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreatePost;
