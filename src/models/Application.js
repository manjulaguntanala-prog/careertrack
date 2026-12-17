import mongoose from "mongoose";
const schema = new mongoose.Schema({
  company: { type: String, trim: true, required: true }, role: { type: String, trim: true, required: true }, type: { type: String, trim: true, required: true }, status: { type: String, enum: ["Wishlist", "Applied", "Assessment", "Interview", "Selected", "Rejected"], default: "Wishlist" }, location: { type: String, trim: true, default: "" }, appliedDate: { type: Date }, interviewDate: { type: Date }, notes: { type: String, trim: true, default: "" }
}, { timestamps: true, strict: "throw" });
export default mongoose.model("Application", schema);
