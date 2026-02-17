import express from 'express';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { getMessages, sendMessage } from '../controllers/message.controller.js';

const router = express.Router();

router.route("/sendmessage/:id").post(isAuthenticated, sendMessage);
router.route("/getmessage/:id").get(isAuthenticated, getMessages);
export default router