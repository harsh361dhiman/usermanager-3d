const { Router } = require('express');
// 👇 UserRoutes ko import karein (apni file ka sahi naam likhein)
const { UserRoutes } = require('./UserRoutes'); 

let FrontedRoutes = Router();

FrontedRoutes.use('/web', UserRoutes); // 👈 Yahan 'UserRoutes' (capital U) likhein

module.exports = { FrontedRoutes };
