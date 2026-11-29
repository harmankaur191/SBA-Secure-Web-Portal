import 'dotenv/config';
import passport from "passport";
import 'passport-github2';
import User from "../models/User.js";
import { Strategy } from "passport-github2";

const GitHubStrategy = Strategy;

passport.use(
    new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL,
        scope:['user.email'],
    },
    async(accessToken, refreshToken, profile, done)=>{
        try{
            const rawEmail = profile.emails?.find((e)=>e.verified)?.value || profile.emails?.[0]?.value || '';
            const email = rawEmail.toLowerCase().trim();
            if(!email ){
                return done(null, false, {message: 'No email returned from Github'})
            }
            const existingUser = await User.findOne({$or:[{githubId: profile.id},{email}]});
            if(existingUser){
                if(!existingUser.githubId){
                    existingUser.githubId = profile.id;
                    await existingUser.save();
                }
                return done(null, existingUser);
            }
            
            const newUser = new User({
                githubId : profile.id,
                username: profile.username,
                email: email

            });

            await newUser.save();
            done(null, newUser);

        }catch(e){
            return done(e);
        }
    }
)
);

passport.serializeUser((user, done)=>{
    done(null, user.id);
});

passport.deserializeUser(async(id, done)=>{
  
        await User.findById(id, (err, user)=> done (err, user));
   
    
})


export default passport;