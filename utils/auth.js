import 'dotenv/config';
import jwt from 'jsonwebtoken';
const secret = process.env.JWT_SECRET;
const expiration ='2h';

export default function signToken(user){
    const payload = {
        _id:user._id,
        username:user.username,
        email: user.email,
    };
    return{
        payload,
        token:jwt.sign({data: payload}, secret, {expiresIn:expiration})
    }
}