const { Sequelize } = require('sequelize');
require('dotenv').config();

const connection = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, {
          dialect: "postgres",
          logging: false,
          dialectOptions: {
              ssl: {
                  require: true,
                  rejectUnauthorized: false, // Supabase ke liye SSL zaroori hai
              },
          },
      })
    : new Sequelize(
          process.env.Db_Database,
          process.env.DB_Username,
          process.env.DB_passward,
          {
              host: process.env.DB_Host,
              port: process.env.DB_PORT,
              dialect: "postgres",
              logging: false,
          }
      );

const connectDb = async () => {
    try {
        await connection.authenticate();
        console.log("✅ Supabase Db connect");
    } catch (error) {
        console.log("❌ DB Error:", error.message);
        process.exit(1);
    }
};

module.exports = { connection, connectDb };
