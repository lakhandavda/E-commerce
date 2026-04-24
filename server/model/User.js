import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    label: { type: String, default: 'Home' },
    street: String,
    city: String,
    state: String,
    pincode: String
});

const userSchema = new mongoose.Schema({
    fullName: { type: String },
    email: { type: String },
    password: { type: String },
    phone: { type: Number },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin", "vendor"]
    },
    storeName: { type: String },
    addresses: [addressSchema],
    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false }
}, { timestamps: true })

export default mongoose.model("User", userSchema);