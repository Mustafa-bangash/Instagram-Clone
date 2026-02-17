import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";
import Post from "../models/post.model.js";

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    if (!userName || !email || !password) {
      return res.status(401).json({
        message: "something is missing",
        success: false,
      });
    }

    const user = await userModel.findOne({ email });
    if (user) {
      return res.status(401).json({
        message: `user with email: ${email} is already registered, please try onther account`,
        success: false,
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    await userModel.create({
      userName,
      email,
      password: hashPassword,
    });
    return res.status(200).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.log("Error",error);
    
  }
};

export const loginUser = async (req, res)=>{
    try {
        const {email, password} = req.body;
       if(!email || !password){
        return res.status(201).json({
            message: 'please fill all missing fields',
            success: false,
        })
       }
       
       let isUser = await userModel.findOne({email})
      if(!isUser){
        return res.status(201).json({
            message: 'incorrect email or password',
            success: false,
        })
      }

      const isPassword = await bcrypt.compare(password, isUser.password)

      const populatePost = await Promise.all([
         isUser.posts.map(async (postId) => {
              const post  = await Post.findById(postId);
              if(post && post.author.equals(isUser._id)){
                return post
              }
              return null;
        })
      ])
     
     let user={
        _id: isUser._id,
        email: isUser.email,
        userName: isUser.userName,
        profilePicture: isUser.profilePic,
        followers: isUser.followers,
        following: isUser.following,
        posts: populatePost
      }
      if(!isPassword){
        return res.status(201).json({
            message: 'incorrect email or password',
            success: false
        })
      }
      const token  = await jwt.sign({userId:isUser._id}, process.env.SECRET_KEY, {expiresIn:'1d'});
      return res.cookie('token',token, {httpOnly:true, sameSite:'strict', maxAge:1*24*60*60*1000}).json({
        message:`Welcome ${isUser.userName}`,
        success:true,
        user
      })
        
    } catch (error) {
        console.log('login failes with error: ', error);
        
    }
}

export const logoutUser = async (_, res)=>{
    try {
        return res.cookie('token',"", {maxAge:0}).json({
            message: 'You are successfully logged out',
            success: true
        })
        
    } catch (error) {
        console.log('Facing error when loging you out,',error);
        
    }
}

export const getProfile = async (req,res)=>{
    try{
      const userId  = req.params.id;
      const user = await userModel.findById(userId)

      return res.status(200).json({
        user,
        success:true
      })
    }
    catch(error){
       console.log("Error: ",error);
    }
}

export const editProfile = async (req,res)=>{
    try {
        const userId = req.id;
        const {bio, gender} = req.body;
        const profilePic = req.file;
        let cloudResponse;
        if(profilePic){
            const fileUri = getDataUri(profilePic);
            cloudResponse = await cloudinary.uploader.upload(fileUri)
        }
        const user = await userModel.findById(userId)
        if(!user){
            return res.status(404).json({
                message: 'user not found',
                success: false
            })
        }
        if(bio) user.bio = bio;
        if(gender) user.gender = gender;
        if(profilePic) user.profilePic = cloudResponse.secure_url;

        user.save();

        return res.status(200).json({
            message:"profile updated",
            success: true,
            user,
        })
    } catch (error) {
        console.log("Error: ",error);
        
    }
}

export const getSuggestedUsers = async (req, res)=>{
try {
    const suggestedUsers = await userModel.find({_id:{$ne: req.id}}).select("-password");
    if(!suggestedUsers){
        return res.status(400).json({
            message:"currently no suggested users",
            success: false,
        })
    }
    return res.status(200).json({
        success: true,
        users: suggestedUsers,
    })
    
   } catch (error) {
    console.log("Error: ", error);
    
   }
}

export const followOrUnfollow = async (req, res)=>{
  try {
     const followkrnaywala = req.id;
     const jiskofollowkrnaha = req.params.id;

     if(followkrnaywala === jiskofollowkrnaha){
      return res.status(400).json({
        message:"you cannot follow or unfollow yourself",
        success: false
      })
     }
     const user = await userModel.findById(followkrnaywala);
     const targetUser = await userModel.findById(jiskofollowkrnaha);

     if(!user || !targetUser){
      return res.status(400).json({
        message: 'user not found',
        success: true,
      })
     }
     
     const isfollowing = await user.following.includes(targetUser);

     if(isfollowing){
      await Promise.all([
         userModel.updateOne({_id:followkrnaywala}, {$pull:{following:jiskofollowkrnaha}}),
         userModel.updateOne({_id:jiskofollowkrnaha},{$pull:{followers:followkrnaywala}})
      ])    
      return res.status(200).json({
        message: 'unfollowed successfully',
        success: true
      })  
     }
     else{
        await Promise.all([
          userModel.updateOne({_id:followkrnaywala},{$push:{following:jiskofollowkrnaha}}),
          userModel.updateOne({_id:jiskofollowkrnaha},{$push:{followers:followkrnaywala}})
        ])
         return res.status(200).json({
        message: 'followed successfully',
        success: true
      }) 
     }

  } catch (error) {
    console.log("Error: ",error);
    
  }
}