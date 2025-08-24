// JavaScript source code
const bcrypt = require("bcrypt");
const { MongoClient } = require("mongodb");

async function createAdmin() {
    const client = new MongoClient("mongodb://localhost:27017"); // update with your DB URI
    await client.connect();
    const db = client.db("crm"); // your CRM DB name
    const users = db.collection("users");

    const password = "Password@123"; // choose a secure password
    const hashedPassword = await bcrypt.hash(password, 12);

    const adminUser = {
        firstName: "Employee",
        lastName: "User",
        username: "employee",
        email: "admin@test.com",
        phone: "0000000000",
        role: "admin",
        password: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    await users.insertOne(adminUser);
    console.log("CRM admin created successfully!");
    await client.close();
}

createAdmin();


