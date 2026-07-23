const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  package: String,
  price: Number,
  payment: String
});

module.exports = mongoose.model("Booking", BookingSchema);