const express = require("express");
const router = express.Router();

// Importing the controllers to route
const tripsController = require("../controllers/trips");

// Routing for Trips Endpoint
router
    .route("/trips")
    .get(tripsController.tripsList);

// Routing for tripsFindByCode - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;