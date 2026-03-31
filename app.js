const db = require('./Utils/db');
const userRoutes = require('./Routes/userRoute');
const busRoutes = require('./Routes/busRoutes');

const express = require('express');
const app = express();

app.use(express.json());

app.use('/users',userRoutes);
app.use('/buses',busRoutes);

db.sync().then(()=>{
    app.listen(3000,()=>{
        console.log('Connected to server 3000');
    });
});