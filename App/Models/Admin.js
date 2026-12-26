const { DataTypes } = require('sequelize');
const { connection } = require('../config/connection');

const Admin = connection.define('Admin', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true // 👈 Google users ke liye password optional
    }
});

module.exports = { Admin };
