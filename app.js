const db = require('./Utils/db');
const userRoutes = require('./Routes/userRoute');
const busRoutes = require('./Routes/busRoutes');
const bookingRoutes = require('./Routes/bookingRoutes');
const Bookings = require('./Models/bookingSchema');
const Users = require('./Models/userSchema');
const Buses = require('./Models/busSchema');

const express = require('express');
const app = express();

app.use(express.json());

//association
// one to many users & bookings
Users.hasMany(Bookings,{foreignKey:'userId'});
Bookings.belongsTo(Users,{foreignKey:'userId'});
// one to many Buses & Bookings
Buses.hasMany(Bookings,{foreignKey:'busId'});
Bookings.belongsTo(Buses,{foreignKey:'busId'});

app.use('/users',userRoutes);
app.use('/buses',busRoutes);
app.use('/bookings',bookingRoutes);

db.sync().then(()=>{
    app.listen(3000,()=>{
        console.log('Connected to server 3000');
    });
});