import express, { urlencoded } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import userRoute from './routes/user.routes.js';
import postRoute from './routes/post.routes.js'
import messageRoute from './routes/message.routes.js'
import connectDb from './utils/db.js';
dotenv.config({});
const port  = process.env.PORT||3000;

const app = express()



app.use(cookieParser());

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

const corsOption = {
    origin: 'http://localhost:5173',
    credentials:true
}
app.use(cors(corsOption));

app.get('/',(req,res)=>{
     res.send({
        message:'i am listening this app',
        success:true
    })
})

app.use('/api/v1/user', userRoute);
app.use('/api/v1/user/post', postRoute);
app.use('/api/v1/user/message', messageRoute);
app.listen(port,()=>{
    connectDb()
    console.log(`This app is listening on Port: ${port}`);
    
})