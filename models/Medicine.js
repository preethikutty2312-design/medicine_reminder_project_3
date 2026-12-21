const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, default: "" },
  quantity: { type: Number, required: true, min: 0 },
  price: { type: Number, required: true, min: 0 },
  expiryDate: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model("Medicine", medicineSchema);
