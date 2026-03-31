const User = require('../Models/userSchema');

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

module.exports = {
    addUser,
    getUser
}