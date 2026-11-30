import express from 'express';
import mongoose from 'mongoose';
import Bookmark from '../models/Bookmark.js';
import authentication from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.use(authentication);

router.post('/', async(req, res)=>{
    try{ 
        
        const title = req.body.title
        const url = req.body.url
        const notes = req.body.notes || ''
         if(!title.trim() || !url.trim()){
            return res.status(400).json({message: 'title and Url are required'});
        }
        const newBookmark = await Bookmark.create({
            user:req.user.data._id,
            title:title,
            url:url,
            notes:notes
        });
       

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

router.get('/:id', async(req, res)=>{
    try{
       
        const bookmark = await Bookmark.find({user:req.user.data._id, _id:req.params.id},'-user').sort({createdAt: -1});
        bookmark
        return res.json(bookmark);

    }catch(e){
        return res.status(500).json(e);
    }
});

router.put('/:id', async(req, res)=>{
    try{
        const bookmark = await Bookmark.findById(req.params.id);
        if(!bookmark){
            return res.status(404).json({message: 'bookmark not found'});
        }
        if(bookmark.user.toString() !== req.user.data._id.toString()){
            return res.status(403).json({message: 'User is not authorized to update this bookmark'})
        }
        if(req.body.title !== undefined){
            bookmark.title = req.body.title;

        }
        if(req.body.content !== undefined){
            bookmark.content = req.body.content;

        }

        const updatedBookmark = await bookmark.save();
        return res.json(updatedBookmark);
    }catch(e){
        return res.status(500).json(e.message);
    }

});

router.delete('/:id', async(req, res)=>{
    try{
         const bookmark = await Bookmark.findById(req.params.id);
        if(!bookmark){
            return res.status(404).json({message: 'Note not found'});
        }
        if(bookmark.user.toString() !== req.user.data._id.toString()){
            return res.status(403).status({message: 'User is not authorized to delete this bookmark'})
        }
       

        const deletedBookmark = await bookmark.deleteOne();
        return res.json(deletedBookmark);

    }catch(e){
        return res.status(500).json(e.message);

    }
});

export default router;