import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true,
        unique: true,
        //simple regex to validate email
        match: [/.+@.+\..+/, "Please enter a valid email address"],
    },

    password: {
        type: String,
        required: true,
    },
},

{
    timestamps: true,
}
);

// Middleware to hash the password before saving 
userSchema.pre("save", async function (next) {
    // Check if password is modified
    if (!this.isModified("password")){
         next();
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Mthod to compare password with hashed password
userSchema.methods.comparePassword = async function (entteredPassword) {
    return await bcrypt.compare(entteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;