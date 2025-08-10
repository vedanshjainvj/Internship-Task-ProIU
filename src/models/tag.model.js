// -------------------- PACKAGE IMPORT FILES -------------------- //
import mongoose from "mongoose";

const TagSchema = new mongoose.Schema({
    tag: { type: String, required: true, unique: true }
}, { timestamps: true });

const TagModel = mongoose.model("Tag", TagSchema);
export default TagModel;
