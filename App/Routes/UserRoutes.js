const { Router } = require('express');
const { Createuser, ViewUser, DeleteUser, UpdateUser } = require('../controler/UserControler');
const { SignupAdmin, LoginAdmin, GoogleLogin } = require('../controler/AuthControler'); // 👈 GoogleLogin add kiya gaya

let UserRoutes = Router();

// CRUD Routes
UserRoutes.post("/create", Createuser);
UserRoutes.get("/view", ViewUser);
UserRoutes.delete("/delete/:id", DeleteUser);
UserRoutes.put("/update/:id", UpdateUser);

// Auth Routes
UserRoutes.post("/signup", SignupAdmin);             // 👈 Signup Route
UserRoutes.post("/login", LoginAdmin);               // 👈 Login Route
UserRoutes.post("/google-login", GoogleLogin);       // 👈 Google Login Route (Sahi jagah par)

module.exports = { UserRoutes };
