import React from "react";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link } from "react-router-dom";
import { MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";

const CommentDialogue = ({ open, setOpen }) => {
    const [text, setText] = useState('');

    const changeHandler = (e)=>{
     const inputText = e.target.value;
     if(inputText.trim()){
        setText(inputText);
     }
     else{
        setText('');
     }
    }
    const sendMessage = (e)=>{
        alert(text)
    }
  return (
    <div>
      <Dialog open={open}>
        <DialogContent
          onInteractOutside={() => setOpen(false)}
          className="min-w-5xl p-0 flex flex-col"
        >
          <div className="flex flex-1">
            <div className="w-1/2 ">
              <img
                src="https://images.unsplash.com/photo-1770646305413-14b76d53a516?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
                className="w-full h-full object-cover rounded-l-lg"
              />
            </div>

            <div className="w-1/2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                  <Link>
                    <Avatar>
                      <AvatarImage />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </Link>
                  <div>
                    <Link className="font-semibold text-xs">username</Link>
                    {/* <span>bio here ..</span> */}
                  </div>
                </div>
                <Dialog >
                  <DialogTrigger asChild>
                    <MoreHorizontal className="cursor-pointer" />
                  </DialogTrigger>
                  <DialogContent className='max-w-[300px] w-[90%] flex flex-col items-center'>
                    <div className="cursor-pointer text-[#ED4956] font-bold py-3 w-full text-center border-b">
                    unFollow
                    </div>
                    <div className="cursor-pointer py-3 w-full text-center">
                    Add to favourite
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <hr />
              <div className="flex-1 overflow-y-auto max-h-96 p-4">
                comment ayega
              </div>
              <div className="p-4">
                <div className="items-center flex gap-2">
                <input onChange={changeHandler} type="text" className="w-full outline-none border border-gray p-1" placeholder="add comment"/>
                <Button disabled={!text.trim()} onClick={sendMessage} variant="outline">Send</Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CommentDialogue;
