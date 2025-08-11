const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;

// Environment variables for security
require('dotenv').config();
const SECRET_KEY = process.env.SECRET_KEY || crypto.randomBytes(32).toString('hex');

// HMAC verification
app.get("/verify", (req, res) => {
    const userKey = req.query.key;
    if (!userKey) return res.status(400).json({ valid: false });
    
    const hmac = crypto.createHmac('sha256', SECRET_KEY);
    const hashedKey = hmac.update(userKey).digest('hex');
    
    // Compare with stored hashes instead of plaintext keys
    const validHashes = JSON.parse(fs.readFileSync("./keys.json")).hashes;
    return res.json({ valid: validHashes.includes(hashedKey) });
});

// Serve obfuscated macro
app.get("/macro", (req, res) => {
    const macro = fs.readFileSync("./Macro.js", "utf8");
    // Add basic obfuscation here
    res.send(macro.split('').reverse().join(''));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));