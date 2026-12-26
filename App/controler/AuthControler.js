const { Admin } = require('../Models/Admin');
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// यदि आप bcrypt इस्तेमाल कर रहे हैं तो नीचे वाली लाइन को uncomment करें:
// const bcrypt = require('bcrypt');

// 1. Admin Signup API
const SignupAdmin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ status: false, message: "Username and password are required!" });
        }

        // Check karein ki admin pehle se exist karta hai ya nahi
        const existingAdmin = await Admin.findOne({ where: { username } });
        if (existingAdmin) {
            return res.status(400).json({ status: false, message: "Admin already exists with this username!" });
        }

        // Agar bcrypt use kar rahe hain toh password hash karein:
        // const hashedPassword = await bcrypt.hash(password, 10);

        // Naya admin create karein (bcrypt use karne par 'password' ki jagah 'hashedPassword' likhein)
        const newAdmin = await Admin.create({
            username,
            password 
        });

        res.status(201).json({
            status: true,
            message: "Admin registered successfully!",
            user: { id: newAdmin.id, username: newAdmin.username }
        });
    } catch (error) {
        res.status(500).json({ status: false, message: "Signup Failed!", error: error.message });
    }
};

// 2. Admin Login API
const LoginAdmin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ status: false, message: "Username and password are required!" });
        }

        // Database mein user dhundhein
        const admin = await Admin.findOne({ where: { username } });
        if (!admin) {
            return res.status(404).json({ status: false, message: "Admin not found!" });
        }

        // Password match karein (bcrypt use karne par bcrypt.compare ka istemal karein)
        // const isMatch = await bcrypt.compare(password, admin.password);
        const isMatch = (password === admin.password);

        if (!isMatch) {
            return res.status(401).json({ status: false, message: "Invalid credentials!" });
        }

        res.status(200).json({
            status: true,
            message: "Login successful!",
            user: { id: admin.id, username: admin.username }
        });
    } catch (error) {
        res.status(500).json({ status: false, message: "Login Failed!", error: error.message });
    }
};

// 3. Google Login / Signup API
const GoogleLogin = async (req, res) => {
    try {
        const { credential } = req.body;
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const email = payload.email; // Google account ka email

        // Check karein ki user database mein hai ya nahi; nahi hai toh naya bana dein
        let [admin, created] = await Admin.findOrCreate({
            where: { username: email },
            defaults: { password: null }
        });

        res.status(200).json({
            status: true,
            message: created ? `Welcome ${payload.name}! Account created.` : `Welcome back, ${payload.name}!`,
            user: { id: admin.id, username: admin.username, picture: payload.picture }
        });
    } catch (error) {
        res.status(401).json({ status: false, message: "Google Login Failed!", error: error.message });
    }
};

module.exports = { SignupAdmin, LoginAdmin, GoogleLogin };
