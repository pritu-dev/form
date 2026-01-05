import mongoose from "mongoose";
import passportLocalMongoosePkg from "passport-local-mongoose";

// ESM fix: default ya package itself
const passportLocalMongoose = passportLocalMongoosePkg.default || passportLocalMongoosePkg;

const { Schema } = mongoose;

const userSchema = new Schema({
  email: { 
        type: String, 
        required: true, 
   }
});

// Plugin must be a function
userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User", userSchema);
export default User;
