const express = require('express');
const router = express.Router();

const userController = require('../Controllers/userController');

router.get('/',userController.getUser);
router.get('/:id/bookings',userController.findAllBookingsWithUserId);
router.post('/',userController.addUser);



module.exports = router;