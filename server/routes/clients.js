// JavaScript source code
// backend/routes/clients.js


const express = require("express");
const router = express.Router();
const Client = require("../models/Client");
const bcrypt = require('bcrypt');

// Create a client
router.post("/", async (req, res) => {
    try {
        const { password, ...rest } = req.body;

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log("password is", hashedPassword);

        // Create client with hashed password
        const client = new Client({ ...rest, password: hashedPassword });
        await client.save();

        res.status(201).json(client);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});



// Get all clients
router.get("/", async (req, res) => {
    try {
        const clients = await Client.find();
        res.json(clients);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

