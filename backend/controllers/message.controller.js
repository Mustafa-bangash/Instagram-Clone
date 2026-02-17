import { Conversation } from "../models/conversation.model.js";
import { Message } from "../models/message.model.js";

export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const recieverId = req.params.id;
        const message = req.body;

        const conversation = await Conversation.findOne({
           participants:{$all:{senderId, recieverId}}
        }) ;
        if(!conversation){
            conversation = await Conversation.create({
                participants:{senderId, recieverId}
            })
        }
        const newMessage = await Message.create({
            senderId,
            recieverId,
            message
        })
        if(newMessage) conversation.messages.push(newMessage._id);

        await Promise.all([
            conversation.save(),
            newMessage.save()
        ])

        return res.status(200).json({
            success: true,
            newMessage
        })
    } catch (error) {
        console.log('Error: ',error);
        
    }
}

export const getMessages = async (req, res) => {
    try {
        const senderId = req.id;
        const recieverId = req.params.id;
        const conversation  = await Conversation.find({
            participants:{$all:{senderId, recieverId}}
        })

        if(!conversation) return res.status(201).json({success: true, message:[]})
            return res.status(200).json({success: true, message:conversation?.messages})
    } catch (error) {
        console.log('Error: ', error);
        
    }
}