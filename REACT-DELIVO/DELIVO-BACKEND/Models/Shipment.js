const mongoose = require("mongoose");

const shipmentSchema = new mongoose.Schema({
  pickup: String,
  destination: String,
  type: String,
  weight: Number,
  status: {
    type: String,
    default: "In Transit"
  }
}, { timestamps: true });

module.exports = mongoose.model("Shipment", shipmentSchema);