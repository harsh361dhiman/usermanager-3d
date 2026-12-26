const express = require('express');
const path = require('path');
require('dotenv').config();
const cors = require('cors');
require('./App/Models/User');
require('./App/Models/User');
require('./App/Models/Admin'); // 👈 Yeh line add karein



const { connectDb, connection } = require('./App/config/connection');
const { FrontedRoutes } = require('./App/Routes/FrontendRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 1. API Routes
app.use('/api', FrontedRoutes);

// 2. React Frontend Build Path (frontend folder postgresql ke andar hai)
const frontendPath = path.join(__dirname, 'frontend', 'dist');
app.use(express.static(frontendPath));

// 3. Express v5 ke liye fallback route ('*' ki jagah middleware use karein)
app.use((req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

const SyanDb = async () => {
    await connectDb();
    await connection.sync({ alter: true });

    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });
};

SyanDb();
