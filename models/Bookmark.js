import mongoose from "mongoose";
import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt';

const bookmarkSchema = new Schema({
    content:{
        type: String,
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: User,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})

const Bookmark = model('Bookmark', bookmarkSchema);

export default Bookmark;