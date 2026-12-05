// API command: json-server.cmd db.json

// 1. GET HTML ELEMENTS
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const downloadJSONBtn = document.getElementById("downloadJSONBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// JSON SERVER API URL
const API_URL = "http://localhost:3000/todos";

// 2. SAVE TASKS INTO LOCAL STORAGE
function saveTasks() {
    const tasks = [];

    taskList.querySelectorAll("li").forEach(function(task) {
        const span = task.querySelector("span");
        const checkbox = task.querySelector("input[type='checkbox']");

        // Skip tasks currently being edited
        if (!span || !checkbox) {
            return;
        }

        const taskData = {
            id: task.dataset.id || null,
            text: span.textContent,
            completed: checkbox.checked
        };

        tasks.push(taskData);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 3. SEARCH AND FILTER TASKS
function filterTasks() {
    const searchText = searchInput.value.toLowerCase();
    const activeButton = document.querySelector(".filter-btn.active");

    if (!activeButton) {
        return;
    }

    const activeFilter = activeButton.dataset.filter;

    taskList.querySelectorAll("li").forEach(function(task) {
        const span = task.querySelector("span");

        if (!span) {
            return;
        }

        const taskText = span.textContent.toLowerCase();
        const isCompleted = task.classList.contains("completed");
        const matchesSearch = taskText.includes(searchText);

        let matchesFilter = true;

        if (activeFilter === "active") {
            matchesFilter = !isCompleted;
        }

        if (activeFilter === "completed") {
            matchesFilter = isCompleted;
        }

        if (matchesSearch && matchesFilter) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
}


// Listen for search input
searchInput.addEventListener("input", filterTasks);


// Listen for filter button clicks
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterTasks();
    });
});


// 4. CREATE TASK ELEMENT
function createTaskElement(taskText, completed = false, taskId = null) {

    const li = document.createElement("li");

    // Store API task ID
    if (taskId !== null) {
        li.dataset.id = taskId;
    }

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.type = "button";
    editBtn.classList.add("edit-btn");

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";

    // Restore completed styling
    if (completed) {
        li.classList.add("completed");
    }

    // Add elements into list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}


// 5. ADD TASK USING POST API
addTaskBtn.addEventListener("click", function() {

    const title = taskInput.value.trim();

    // Check whether the input is empty
    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    // Send POST request to JSON Server
    fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title,
            completed: false
        })

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        return response.json();

    })

    .then(newTask => {

        console.log("Task added successfully:", newTask);

        // Create task element using the returned API data
        const li = createTaskElement(
            newTask.title,
            newTask.completed,
            newTask.id
        );

        // Display the new task
        taskList.appendChild(li);

        saveTasks();
        filterTasks();

        // Clear input field
        taskInput.value = "";

    })

    .catch(error => {

        console.log("Error:", error);
        alert("Unable to add task!");

    });

});

// 6. EDIT, DELETE AND COMPLETE TASKS
taskList.addEventListener("click", function(event) {

    const task = event.target.closest("li");

    if (!task) {
        return;
    }

    
    // DELETE TASK USING JSON SERVER API
    if (
        event.target.tagName === "BUTTON" &&
        event.target.textContent === "Delete"
    ) {

        // Get task ID
        const taskId = task.dataset.id;

        // Check whether task ID exists
        if (!taskId) {
            alert("Task ID is missing!");
            return;
        }

        // Send DELETE request to JSON Server
        fetch(`${API_URL}/${taskId}`, {

            method: "DELETE"

        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            console.log("Task deleted successfully!");

            // Remove task from webpage
            task.remove();

            // Apply search and filter
            filterTasks();

        })

        .catch(error => {

            console.log("Error:", error);
            alert("Unable to delete task!");

        });

        return;
    }



    // COMPLETE TASK USING PATCH API
    if (event.target.type === "checkbox") {

        const taskId = task.dataset.id;
        const checkbox = event.target;

        // Check whether task ID exists
        if (!taskId) {
            alert("Task ID is missing!");
            checkbox.checked = !checkbox.checked;
            return;
        }

        // Get the new completion status
        const newStatus = checkbox.checked;

        // Send PATCH request to JSON Server
        fetch(`${API_URL}/${taskId}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                completed: newStatus
            })

        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to update task status");
            }

            return response.json();

        })

        .then(updatedTask => {

            console.log("Task status updated:", updatedTask);

            // Update completed styling
            task.classList.toggle(
                "completed",
                updatedTask.completed
            );

            // Update Local Storage
            saveTasks();

            // Apply search and filter
            filterTasks();

        })

        .catch(error => {

            console.log("Error:", error);

            // Restore previous checkbox status
            checkbox.checked = !newStatus;

            alert("Unable to update task status!");

        });

        return;
    }


    // EDIT TASK
    if (event.target.classList.contains("edit-btn")) {

        const span = task.querySelector("span");

        const currentText = span.textContent;

        // Store original text for Cancel
        task.dataset.originalText = currentText;

        // Create input field
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = currentText;

        // Create Save button
        const saveBtn = document.createElement("button");
        saveBtn.textContent = "Save";
        saveBtn.type = "button";
        saveBtn.classList.add("save-btn");

        // Create Cancel button
        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";
        cancelBtn.type = "button";
        cancelBtn.classList.add("cancel-btn");

        // Replace task text with input
        span.replaceWith(editInput);

        // Hide Edit button
        event.target.style.display = "none";

        // Insert Save and Cancel buttons
        task.insertBefore(saveBtn, event.target);
        task.insertBefore(cancelBtn, event.target);

        return;
    }


    // SAVE EDITED TASK USING PATCH API
    if (event.target.textContent === "Save") {

        const editInput = task.querySelector("input[type='text']");
        const newText = editInput.value.trim();

        // Check whether edited text is empty
        if (newText === "") {
            alert("Task cannot be empty!");
            return;
        }

        // Get API task ID
        const taskId = task.dataset.id;

        if (!taskId) {
            alert("Task ID is missing!");
            return;
        }

        // Send PATCH request to JSON Server
        fetch(`${API_URL}/${taskId}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: newText
            })

        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to update task");
            }

            return response.json();

        })

        .then(updatedTask => {

            console.log("Task updated successfully:", updatedTask);

            // Update task title on webpage
            const span = document.createElement("span");
            span.textContent = updatedTask.title;

            editInput.replaceWith(span);

            // Remove Save and Cancel buttons
            task.querySelectorAll("button").forEach(function(button) {

                if (
                    button.textContent === "Save" ||
                    button.textContent === "Cancel"
                ) {
                    button.remove();
                }

            });

            // Show Edit button again
            task.querySelector(".edit-btn").style.display = "";

            // Update Local Storage
            saveTasks();

            // Apply search and filter
            filterTasks();

        })

        .catch(error => {

            console.log("Error:", error);
            alert("Unable to update task!");

        });

        return;
    }

    // CANCEL EDITING
    if (event.target.textContent === "Cancel") {

        const editInput = task.querySelector("input[type='text']");

        const originalText = task.dataset.originalText;

        const span = document.createElement("span");
        span.textContent = originalText;

        editInput.replaceWith(span);

        // Remove Save and Cancel buttons
        task.querySelectorAll("button").forEach(function(button) {

            if (
                button.textContent === "Save" ||
                button.textContent === "Cancel"
            ) {
                button.remove();
            }

        });

        // Show Edit button again
        task.querySelector(".edit-btn").style.display = "";

    }

});

// 7. LOAD TASKS FROM LOCAL STORAGE
function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");
    
    // Check whether Local Storage contains tasks
    if (savedTasks === null) {
        return false;
    }

    const tasks = JSON.parse(savedTasks);

    taskList.innerHTML = "";

    tasks.forEach(function(taskData) {

        const li = createTaskElement(
            taskData.text,
            taskData.completed,
            taskData.id
        );

        taskList.appendChild(li);

    });
    return true;
}

// 8. GET TASKS FROM JSON SERVER API
function getTasks() {

    fetch(API_URL)

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to retrieve tasks");
            }

            return response.json();

        })

        .then(data => {

            console.log("JSON Server data received:", data);

            // Clear existing tasks
            taskList.innerHTML = "";

            // Display tasks from JSON Server
            data.forEach(task => {

                const li = createTaskElement(
                    task.title,
                    task.completed,
                    task.id
                );

                taskList.appendChild(li);

            });

            console.log("Tasks successfully loaded from JSON Server!");

            filterTasks();

        })

        .catch(error => {

            console.log("Error:", error);

            alert("Unable to retrieve tasks from JSON Server!");

        });

}

// 9. INITIALIZE APPLICATION
// Check whether saved tasks exist
const hasSavedTasks = loadTasks();

// Retrieve initial tasks from API
getTasks();


// DOWNLOAD JSON FROM JSON SERVER
downloadJSONBtn.addEventListener("click", function() {

    // Retrieve tasks from JSON Server
    fetch(API_URL)

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to retrieve tasks");
            }

            return response.json();

        })

        .then(data => {

            console.log("JSON data received:", data);

            // Convert tasks into formatted JSON
            const jsonData = JSON.stringify(data, null, 4);

            // Create a Blob object
            const blob = new Blob([jsonData], {
                type: "application/json"
            });

            // Create temporary download URL
            const url = URL.createObjectURL(blob);

            // Create download link
            const link = document.createElement("a");
            link.href = url;
            link.download = "my-tasks.json";

            // Download the JSON file
            link.click();

            // Release temporary URL
            URL.revokeObjectURL(url);

            console.log("JSON file downloaded successfully!");

        })

        .catch(error => {

            console.log("Error:", error);
            alert("Unable to download JSON data!");

        });
        
});
