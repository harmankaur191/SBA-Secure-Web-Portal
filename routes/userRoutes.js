import 'dotenv/config';
import express from 'express';
import User from '../models/User.js'

import signToken from '../utils/auth.js';
import Passport from '../config/Passport.js';
const router = express.Router();



router.post('/register', async(req, res)=>{

   try{
        
        const newUser = await User.create(req.body);
        
        if(!newUser){
            return res.status(400).json({message:"enter valid username or email"})
        }
        const {payload,token} = signToken(newUser);
        // const userResponse = newUser.toObject();
        // delete userResponse.password;
        res.status(201).json({token, user:payload});
    }catch(e){
        if(e.code === 11000){
            return res.status(400).json({message:"username or email already in use"});
        }
        if(e.name === 'ValidationError'){
            return res.status(400).json({message: e.message});
        }
       return res.status(500).json(e.message);
    }

});

router.post('/login', async (req, res)=>{

    try{
        if(!req.body.email || !req.body.password){
            throw new Error('Incomplete Data from request.');
        }
        const user = await User.findOne({email: req.body.email.toLowerCase().trim()})
        if(!user){
            return res.status(400).json({message:"Incorrect email or password"})
        }
        const correctPw = await user.isCorrectPassword(req.body.password);
        if(!correctPw){
            return res.status(400).json({message: "Incorrect email or password"});
        }

       
        const{payload, token} =signToken(user);
        console.log(token);
        return res.json({token, user:payload});
    }catch(e){
        return res.status(400).json(e.message);
    }
});

router.get(
  '/auth/github',
  Passport.authenticate('github', { scope: ['user:email'] }) // Request email scope
);

router.get('/auth/github/callback',(req, res, next)=>{
    Passport.authenticate('github', {
    failureRedirect: '/login', // Where to redirect if user denies
    session: false // We are using tokens, not sessions
  },(err, user, info)=>{
    if(err){
        console.error('Github error', err);
        return res.status(500).json({message:err.message});
    }
    if(!user){
        return res.status(401).json({message: info?.message || "Github authenication failed"})
    
  }
  
const {payload, token} = signToken(user);
    // Redirect the user to the frontend with the token, or send it in the response
   return res.json({token, user: payload});
  })(req, res, next);
});
export default router;