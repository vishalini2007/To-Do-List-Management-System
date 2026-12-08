var express = require('express');
var router = express.Router();

var dbconnect = require('../mongoclient');
const dbclient = dbconnect.db("todolist");


// POST - Add task
router.post("/post", (req, res) => {

    let task = req.body.task;
    let date = req.body.date;
    let time = req.body.time;

    let newTask = {
        id: Date.now(),
        task: task,
        date: date,
        time: time,
        completed: false
    };

    dbclient.collection('tasklist').insertOne(newTask)
    .then(() => {
        res.send("Added Successfully");
    });

});


// GET - Get all tasks
router.get("/get", (req, res) => {

    dbclient.collection('tasklist').find().toArray()
    .then((data) => {
        res.json(data);
    });

});


// EDIT
router.put("/put/:id", (req, res) => {

    let id = Number(req.params.id);
    let status = req.body.completed;

    let task = req.body.task;
    let date = req.body.date;
    let time = req.body.time;

    dbclient.collection('tasklist').updateOne(
        { id: id },
        {
            $set: {
                task: task,
                date: date,
                time: time,
                ompleted: status
            }
        }
    )
    .then((result) => {

        if (result.matchedCount > 0) {
            res.send("Updated Successfully");
        }
        else {
            res.send("Task Not Found");
        }

    });

});


// DELETE
router.delete("/delete/:id", (req, res) => {

    let id = Number(req.params.id);

    dbclient.collection('tasklist').deleteOne({ id: id })
    .then((result) => {

        if (result.deletedCount > 0) {
            res.send("Deleted Successfully");
        }
        else {
            res.send("Task Not Found");
        }

    });

});


// UPDATE STATUS
router.put("/status/:id", (req, res) => {

    let id = Number(req.params.id);
    let status = req.body.completed;

    dbclient.collection('tasklist').updateOne(
        { id: id },
        {
            $set: {
                completed: status
            }
        }
    )
    .then((result) => {

        if (result.matchedCount > 0) {
            res.send("Status Updated");
        }
        else {
            res.send("Task Not Found");
        }

    });

});


module.exports = router;