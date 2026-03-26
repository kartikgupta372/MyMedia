import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
    },
    bio: {
        type: String,
        default: "",
    },
    interests: {
        type: [String],
        default: [],
    },
    location: {
        type: String,
        default: "",
    },
    followers: {
        type: Number,
        default: 0,
    },
    following: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;