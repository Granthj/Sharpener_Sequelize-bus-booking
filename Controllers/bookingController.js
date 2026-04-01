const User = require('../Models/userSchema');
const Booking = require('../Models/bookingSchema');
const Bus = require('../Models/busSchema');

const postUserBooking = async(req,res)=>{

    try{
        const { userId, busId, seatNumber } = req.body;
        const user = await User.findByPk(userId);
        const bus = await Bus.findByPk(busId);
        const booking = await Booking.create({
            seatNumber,
            userId:user.id,                                                                     
            busId : bus.id
        });

        res.status(201).json(booking);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
}



module.exports = {
    postUserBooking
}