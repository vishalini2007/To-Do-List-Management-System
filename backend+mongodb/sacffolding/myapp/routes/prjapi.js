var express = require('express');
var router = express.Router();

let tasks = [];

// POST - Add task
router.post("/post/api", (req, res) => {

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

    tasks.push(newTask);

    res.send("Added Successfully");
});


// GET - Get all tasks
router.get("/get/api", (req, res) => {

    res.json(tasks);

});


//EDIT
router.put("/put/api/:id", (req, res) => {

    let id = Number(req.params.id);

    let task = req.body.task;
    let date = req.body.date;
    let time = req.body.time;

    let found = false;

    tasks.forEach(function(item) {

        if (item.id == id) {

            item.task = task;
            item.date = date;
            item.time = time;

            found = true;
        }

    });

    if (found) {
        res.send("Updated Successfully");
    }
    else {
        res.send("Task Not Found");
    }

});

//DELETE
router.delete("/delete/api/:id", (req, res) => {

    let id = Number(req.params.id);

    let newTasks = [];

    tasks.forEach(function(item) {

        if (item.id != id) {
            newTasks.push(item);
        }

    });

    tasks = newTasks;

    res.send("Deleted Successfully");

});
module.exports = router;

//-PUT--Checkbox status
router.put("/status/api/:id", (req, res) => {

    let id = Number(req.params.id);
    let status = req.body.completed;
    tasks.forEach(function(item) {

        if (item.id == id) {

            item.completed = status;

        }

    });

    res.send("Status Updated");

});