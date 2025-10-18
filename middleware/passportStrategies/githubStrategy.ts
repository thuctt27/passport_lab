import { Strategy as GitHubStrategy } from 'passport-github2';
import { PassportStrategy } from '../../interfaces/index';
import { Profile } from 'passport';
import type { VerifyCallback } from "passport-oauth2";

function findOrCreate(profileId: string, displayName: string) {
  let user = database.find((user) => user.id === profileId);

  if (!user) {
    user = { id: profileId, name: displayName };
    database.push(user);
  }

  return user;
}
const githubStrategy= new GitHubStrategy({
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET!,
    callbackURL: "http://localhost:8000/auth/github/callback"
  },
  function(accessToken:string, refreshToken:string, profile:Profile, done:VerifyCallback) {
   
    const user =findOrCreate(profile.id) 
    done(null, user);
  }
)


const passportGitHubStrategy: PassportStrategy = {
    name: 'github',
    strategy: githubStrategy,
};

export default passportGitHubStrategy;
