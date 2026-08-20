import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    trackingNumber: { type: String, unique: true, required: true },
    sender: { type: String, required: true },
    receiver: { type: String, required: true },
    address: { type: String, required: true },
    status: {
      type: String,
      required: true,
      enum: ["created", "in_transit", "cancelled", "delivered"],
    },
  },
  { timestamps: true },
);

const Package = mongoose.model("Package", packageSchema);
export default Package;
