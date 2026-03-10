import express from 'express';

const router=express.Router();
import { getAllContacts } from '../controllers/message.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getMessagesByUserid, sendMessage ,getChatPartners} from '../controllers/message.controller.js';

router.get("/contacts",protectRoute,getAllContacts);

router.get("/chats",protectRoute,getChatPartners);
router.get("/:id",protectRoute,getMessagesByUserid);

 router.post("/send/:id",protectRoute,sendMessage);



export default router; 