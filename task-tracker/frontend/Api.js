const API_URL = "http://127.0.0.1:8000/tasks/";

// Fetch all tasks with optional search and status filters
async function getTasks(search = "", status = "") {
    let url = API_URL + "?limit=100";

    if (search) {
        url += "&search=" + encodeURIComponent(search);
    }

    if (status) {
        url += "&status=" + encodeURIComponent(status);
    }

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch tasks");
    }

    return await response.json();
}

// Create a new task
async function createTask(taskData) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Unable to create task");
    }

    return await response.json();
}

// Update an existing task
async function updateTask(taskId, taskData) {
    const response = await fetch(API_URL + taskId, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Unable to update task");
    }

    return await response.json();
}

// Delete an existing task
async function deleteTask(taskId) {
    const response = await fetch(API_URL + taskId, {
        method: "DELETE"
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Unable to delete task");
    }
}