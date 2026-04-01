const User = require('../Models/userSchema');
const Booking = require('../Models/bookingSchema');
const Bus = require('../Models/busSchema');
const addUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!name || !email || !age) {
            return res.status(400).send("All fields are required");
        }
        const user = await User.create({ name: name, email: email, age: age });

        res.status(200).json(user);
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const getUser = async (req, res) => {
    try {
        const user = await User.findAll();

        if (user.length === 0) return res.status(404).send('User not found!');

        res.status(200).json(user);
    }
    catch (err) {
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const findAllBookingsWithUserId = async(req,res)=>{
    try{

        const id = req.params.id;
        const bookings = await Booking.findAll({
            where:{
                userId:id,
            },
            attributes:['id','seatNumber'],
            include:{
                model:Bus,
                attributes:['busNumber','id']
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
    addUser,
    getUser,
    findAllBookingsWithUserId
}