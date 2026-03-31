const db = require('../Utils/db');
const {DataTypes} = require('sequelize');

const paymentSchema = db.define('Payments',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    amountPaid:{
        type:DataTypes.FLOAT,
        allowNull:false
    },
    paymentStatus:{
        type:DataTypes.STRING,
        allowNull:false
    },
    bookingId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }    
});
module.exports = paymentSchema;