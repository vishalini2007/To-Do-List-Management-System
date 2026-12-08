var express = require('express');
var router = express.Router();



/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// * POST METHOD *

// Middleware to read JSON data
router.use(express.json());

// POST method
router.post("/data", (req, res) => {

    // Receiving the data
    const number = req.body.number;
    const name = req.body.name;
    const skills = req.body.skills;
    const address = req.body.address;

    console.log("Number:", number);
    console.log("Name:", name);
    console.log("Skills:", skills);
    console.log("Address:", address);

    res.send("Data received successfully");
});

module.exports = router;