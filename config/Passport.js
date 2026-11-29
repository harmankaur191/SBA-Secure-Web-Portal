import passport from "passport";

import  'passport-github2';
import User from "../models/User";
const GitHubStrategy =(passport-github2).Strategy;



passport.use(
    new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: process.env.GITHUB_CALLBACK_URL,
    },
    async(accessToken, refreshToken, Profiler, done)=>{
        try{
            const existingUser = await User.findOne({githubId: Profiler.id});
            if(existingUSer){
                return done(null, existingUser);
            }
            const newUser = new User({
                githubId : profile.id,
                username: profile.username,
                email: profile.emails[0].value,

            });

            await newUser.save();
            done(null, newUser);

        }catch(e){
            done(e);
        }
    }
)
);

passport.serializeUser((user, done)=>{
    done(null, user.id);
});

passport.deserializeUser((id, done)=>{
    User.findById(id, (err, user)=> done (err, user));
})