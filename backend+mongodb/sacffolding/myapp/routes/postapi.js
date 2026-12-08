var express = require('express');
var router = express.Router();
router.post("/api", (req, res) => {
    let data1=req.body.name
    let data2=req.body.pw

    console.log(data1+ data2 +"received")
    res.send(data1+ data2 +"received")
    
    

 
})
module.exports = router;