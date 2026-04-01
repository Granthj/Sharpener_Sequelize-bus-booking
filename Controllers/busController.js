const Bus = require('../Models/busSchema');
const Booking = require('../Models/bookingSchema');
const User = require('../Models/userSchema');
const {Op} = require('sequelize');

const getBusesWithId = async(req,res)=>{

    try{
        const {seats} = req.params;

        const bus = await Bus.findOne({
            where:{
                availableSeats:{
                    [Op.gt]: seats
                }
            }
        });

        if(!bus){
            return res.status(404).send('Bus not found!');
        }

        return res.status(200).json(bus);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const postBusDetails = async(req,res)=>{

    try{
        const {busNumber, totalSeats, availableSeats} = req.body;

        const bus = await Bus.create({busNumber:busNumber,totalSeats:totalSeats,availableSeats:availableSeats});

        res.status(200).json(bus); 
    }
     catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
}

const findAllBookingsWithBusId = async(req,res)=>{
    try{

        const id = req.params.id;
        const bookings = await Booking.findAll({    
            where:{
                busId:id,
            },
            attributes:['id','seatNumber'],
            include:{
                model:User,
                attributes:['name','email']
            }
        });
        res.status(200).json(bookings);

    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
}
module.exports = {
    getBusesWithId,
    postBusDetails,
    findAllBookingsWithBusId
}