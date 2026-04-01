const express = require('express');
const router = express.Router();

const busController = require('../Controllers/busController');
router.get('/available/:seats',busController.getBusesWithId);
router.post('/',busController.postBusDetails);
router.get('/:id/bookings',busController.findAllBookingsWithBusId);


module.exports = router;