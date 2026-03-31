const db = require('../Utils/db');
const {DataTypes} = require('sequelize');

const userSchema = db.define('Users',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    }
});
module.exports = userSchema;