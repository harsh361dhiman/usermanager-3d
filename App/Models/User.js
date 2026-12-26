const { DataTypes } = require('sequelize');
const {connection} = require('../config/connection');

let User = connection.define("User",{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    UserName : {
        type : DataTypes.STRING,
        allowNull : false
    },
    UserEmail :{
        type: DataTypes.STRING,
        unique : true,
        allowNull : false
    },
    poneNumber : {
        type : DataTypes.STRING,
        allowNull : false
    },
    message : {
        type : DataTypes.TEXT,
        allowNull : false
    }
},
{
    tableName : "users",
    timestamps : true
}
)
module.exports = {User}