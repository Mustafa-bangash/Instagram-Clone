import { createSlice } from "@reduxjs/toolkit";

const postSlice = createSlice({
    name:'post',
    initialState:{
        post:[]
    },
    reducers:{
        setUserPost:(state, action)=>{
            state.post = action.payload;
        }
    }
});

export const {setUserPost} = postSlice.actions;
export default postSlice.reducer;
