const db = require('../Utils/db');
const {DataTypes} = require('sequelize');


const bookingSchema = db.define('Bookings',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    seatNumber:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    busId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
module.exports = bookingSchema;