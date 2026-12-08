let editId = null;
let deleteId = null;

let allTasks = [];


// ===============================
// MESSAGE
// ===============================

function showMessage(text) {

    let message =
        document.getElementById("message");

    message.innerText = text;

    message.style.display = "block";

    setTimeout(function() {

        message.style.display = "none";

    }, 2000);

}


// ===============================
// ADD / UPDATE
// ===============================

function sendData() {

    let task =
        document.getElementById("task").value.trim();

    let date =
        document.getElementById("date").value;

    let time =
        document.getElementById("time").value;


    // CHECK EMPTY

    if (
        task == "" ||
        date == "" ||
        time == ""
    ) {

        showMessage("Please fill all fields");

        return;
    }


    // ===============================
    // UPDATE
    // ===============================

    if (editId != null) {

        axios.put(

            "http://localhost:3000/api/put/"
            + editId,

            {
                task: task,
                date: date,
                time: time
            }

        )

        .then(function(response) {

            showMessage(
                "Updated Successfully"
            );

            editId = null;

            clearInputs();

            document.getElementById(
                "submitBtn"
            ).innerText = "Add";

            getTasks();

        })

        .catch(function(error) {

            console.log(error);

            showMessage(
                "Error updating task"
            );

        });

    }


    // ===============================
    // ADD
    // ===============================

    else {

        axios.post(

            "http://localhost:3000/api/post",

            {
                task: task,
                date: date,
                time: time
            }

        )

        .then(function(response) {

            showMessage(
                "Added Successfully"
            );

            clearInputs();

            getTasks();

        })

        .catch(function(error) {

            console.log(error);

            showMessage(
                "Error adding task"
            );

        });

    }

}


// ===============================
// CLEAR INPUTS
// ===============================

function clearInputs() {

    document.getElementById(
        "task"
    ).value = "";

    document.getElementById(
        "date"
    ).value = "";

    document.getElementById(
        "time"
    ).value = "";

}


// ===============================
// GET TASKS
// ===============================

function getTasks() {

    axios.get(

        "http://localhost:3000/api/get"

    )

    .then(function(response) {

        console.log("Backend data:", response.data);

        allTasks = response.data;

        displayTasks(allTasks);

        updateStatistics(allTasks);

        console.log("allTasks:", allTasks);

    })

    .catch(function(error) {

        console.log(error);

        showMessage(
            "Error loading tasks"
        );

    });

}


// ===============================
// SEARCH + FILTER + SORT
// ===============================

function applyFilters() {

    let searchText =
        document.getElementById(
            "searchInput"
        ).value
        .toLowerCase()
        .trim();


    let filter =
        document.getElementById(
            "filterSelect"
        ).value;


    let sort =
        document.getElementById(
            "sortSelect"
        ).value;


    let filteredTasks = [];


    // ===============================
    // SEARCH + FILTER
    // ===============================

    allTasks.forEach(function(item) {

        let matchesSearch =
            item.task
            .toLowerCase()
            .includes(searchText);


        let matchesFilter = true;


        // PENDING

        if (filter == "pending") {

            if (item.completed == true) {

                matchesFilter = false;

            }

        }


        // COMPLETED

        if (filter == "completed") {

            if (item.completed != true) {

                matchesFilter = false;

            }

        }


        if (
            matchesSearch &&
            matchesFilter
        ) {

            filteredTasks.push(item);

        }

    });


    // ===============================
    // SORT
    // ===============================

    filteredTasks.sort(
        function(a, b) {

            let dateTimeA =
                new Date(
                    a.date + "T" + a.time
                );


            let dateTimeB =
                new Date(
                    b.date + "T" + b.time
                );


            if (sort == "newest") {

                return dateTimeB - dateTimeA;

            }

            else {

                return dateTimeA - dateTimeB;

            }

        }
    );


    displayTasks(
        filteredTasks
    );

}


// ===============================
// DISPLAY TASKS
// ===============================

function displayTasks(data) {

    let tableBody =
        document.getElementById(
            "taskBody"
        );


    let emptyMessage =
        document.getElementById(
            "emptyMessage"
        );


    tableBody.innerHTML = "";


    // ===============================
    // NO TASKS
    // ===============================

    if (data.length == 0) {

        if (allTasks.length == 0) {

            emptyMessage.innerText =
                "No tasks yet. Add one above!";

        }

        else {

            emptyMessage.innerText =
                "No matching tasks found.";

        }


        emptyMessage.style.display =
            "block";

    }


    // ===============================
    // TASKS AVAILABLE
    // ===============================

    else {

        emptyMessage.style.display =
            "none";


        data.forEach(
            function(item) {

                let row =
                    document.createElement(
                        "tr"
                    );


                let completed =
                    item.completed == true;


                // COMPLETED ROW

                if (completed) {

                    row.classList.add(
                        "completed-row"
                    );

                }


                let completedClass =
                    completed
                    ? "completed-task"
                    : "";


                row.innerHTML = `

                    <td class="${completedClass}">
                        ${item.task}
                    </td>

                    <td class="${completedClass}">
                        ${item.date}
                    </td>

                    <td class="${completedClass}">
                        ${item.time}
                    </td>

                    <td class="${completedClass}">

                        <input
                            type="checkbox"

                            ${
                                completed
                                ? "checked disabled"
                                : ""
                            }

                            onchange="
                                changeStatus(
                                    ${item.id},
                                    this.checked
                                )
                            "
                        >

                    </td>


                    <td>

                        <button
                            class="edit"

                            onclick="
                                editTask(
                                    ${item.id}
                                )
                            "

                            ${
                                completed
                                ? "disabled"
                                : ""
                            }
                        >
                            Edit
                        </button>


                        <button
                            class="delete"

                            onclick="
                                deleteTask(
                                    ${item.id}
                                )
                            "
                        >
                            Delete
                        </button>

                    </td>

                `;


                tableBody.appendChild(
                    row
                );

            }
        );

    }

}


// ===============================
// STATISTICS
// ===============================

function updateStatistics(data) {

    let total = data.length;

    let completed = 0;

    let pending = 0;


    data.forEach(
        function(item) {

            if (item.completed == true) {

                completed++;

            }

            else {

                pending++;

            }

        }
    );


    // TOTAL

    document.getElementById(
        "totalTasks"
    ).innerText = total;


    // PENDING

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;


    // COMPLETED

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

}


// ===============================
// CHANGE STATUS
// ===============================

function changeStatus(
    id,
    status
) {

    axios.put(

        "http://localhost:3000/api/status/"
        + id,

        {
            completed: status
        }

    )

    .then(function(response) {

        showMessage(
            "Task Completed"
        );

        getTasks();

    })

    .catch(function(error) {

        console.log(error);

        showMessage(
            "Error updating status"
        );

    });

}


// ===============================
// EDIT TASK
// ===============================

function editTask(id) {

    editId = id;


    document.getElementById(
        "submitBtn"
    ).innerText = "Update";


    axios.get(

        "http://localhost:3000/api/get"

    )

    .then(function(response) {

        let data = response.data;


        data.forEach(
            function(item) {

                if (item.id == id) {

                    document.getElementById(
                        "task"
                    ).value = item.task;


                    document.getElementById(
                        "date"
                    ).value = item.date;


                    document.getElementById(
                        "time"
                    ).value = item.time;

                }

            }
        );

    })

    .catch(function(error) {

        console.log(error);

        showMessage(
            "Error loading task"
        );

    });

}


// ===============================
// DELETE - OPEN POPUP
// ===============================

function deleteTask(id) {

    deleteId = id;


    let popup =
        document.getElementById(
            "deletePopup"
        );


    popup.style.display = "flex";

}


// ===============================
// CANCEL DELETE
// ===============================

function cancelDelete() {

    deleteId = null;


    let popup =
        document.getElementById(
            "deletePopup"
        );


    popup.style.display = "none";

}


// ===============================
// CONFIRM DELETE
// ===============================

function confirmDelete() {

    if (deleteId == null) {

        return;

    }


    axios.delete(

        "http://localhost:3000/api/delete/"
        + deleteId

    )

    .then(function(response) {

        console.log(
            "Delete response:",
            response.data
        );


        deleteId = null;


        let popup =
            document.getElementById(
                "deletePopup"
            );


        popup.style.display = "none";


        showMessage(
            "Deleted Successfully"
        );


        getTasks();

    })

    .catch(function(error) {

        console.log(error);

        showMessage(
            "Error deleting task"
        );

    });

}


// ===============================
// LOAD TASKS
// ===============================

window.onload = function() {

    getTasks();

};