// JavaScript source code
// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const clientsRoutes = require("./routes/clients");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/v1/user/create/client", clientsRoutes); // matches your frontend

mongoose.connect("mongodb://localhost:27017/yourdb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.listen(4000, () => console.log("Server running on http://localhost:4000"));

