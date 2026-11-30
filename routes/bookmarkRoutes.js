import express from 'express';
import mongoose from 'mongoose';
import Bookmark from '../models/Bookmark.js';
import authentication from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.use(authentication);

router.post('/', async(req, res)=>{
    try{  console.log("id",req.user.data_id)
        const newBookmark = await Bookmark.create({
            user:req.user.data._id,
            title:req.body.title,
            url:req.body.url,
            notes:req.body.notes
        });
        // if(!title.trim() || !url.trim()){
            // return res.status(400).json({message: 'title and Url are required'});
        // }

        return res.status(201).json(newBookmark);

    }catch(e){
        return res.status(404).json(e.message);
    }
});

router.get('/', async(req, res)=>{
    try{
       
        const bookmark = await Bookmark.find({user:req.user.data._id}).sort({createdAt: -1});
        return res.json(bookmark);

    }catch(e){
        return res.status(500).json(e);
    }
});



export default router;