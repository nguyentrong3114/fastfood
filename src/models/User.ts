import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    fullName: String,
    username: {
        type: String,
        unique: true,
        required: true,
    },
    phone: String,
    address: String,
    email: String,
    password: String,
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    createdAt: Date,
    updatedAt: Date
});

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
