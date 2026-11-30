import mongoose from "mongoose";
import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt';
import User from "./User.js";

const bookmarkSchema = new Schema({
    
    user: {
        type: Schema.Types.ObjectId,
        ref: User,
        required: true
    },
    title:{
        type:String,
        required: true,
        trim: true
    },
    url:{
        type: String,
        required: true,
        trim: true
    },
    notes:{
        type: String,
        trim: true,
        default:'',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})

const Bookmark = model('Bookmark', bookmarkSchema);

export default Bookmark;