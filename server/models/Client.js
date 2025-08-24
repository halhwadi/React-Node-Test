// JavaScript source code
// backend/models/Client.js
const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true }, // hash if needed
}, { timestamps: true });

module.exports = mongoose.model("Client", ClientSchema);

