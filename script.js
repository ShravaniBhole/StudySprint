const TASKS_KEY = "studysprint_tasks";
const NOTES_KEY = "studysprint_notes";

function getTasks() {
    const savedTasks = localStorage.getItem(TASKS_KEY);
    return savedTasks ? JSON.parse(savedTasks) : [];
}

function saveTasks(tasks) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function addTask(text) {
    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks(tasks);
    renderTasks();
    updateProgress();
}

function toggleTask(taskId) {
    const tasks = getTasks();

    const updatedTasks = tasks.map(function(task) {
        if (task.id === taskId) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks(updatedTasks);
    renderTasks();
    updateProgress();
}

function deleteTask(taskId) {
    const tasks = getTasks();
    const remainingTasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    saveTasks(remainingTasks);
    renderTasks();
    updateProgress();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");

    if (!taskList) {
        return;
    }

    const tasks = getTasks();
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="task-item">No tasks yet. Add your first study goal above.</li>';
        return;
    }

    tasks.forEach(function(task) {
        const item = document.createElement("li");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        item.innerHTML = `
            <div class="task-left">
                <input class="task-check" type="checkbox" ${task.completed ? "checked" : ""}>
                <span class="task-text"></span>
            </div>
            <button class="delete-task" type="button">Delete</button>
        `;

        item.querySelector(".task-text").textContent = task.text;
        item.querySelector(".task-check").addEventListener("change", function() {
            toggleTask(task.id);
        });
        item.querySelector(".delete-task").addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskList.appendChild(item);
    });
}

function updateProgress() {
    const tasks = getTasks();
    const total = tasks.length;
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;
    const pending = total - completed;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    const totalTasks = document.getElementById("totalTasks");
    const pendingTasks = document.getElementById("pendingTasks");
    const completedTasks = document.getElementById("completedTasks");
    const progressPercent = document.getElementById("progressPercent");
    const progressFill = document.getElementById("progressFill");

    if (totalTasks) totalTasks.textContent = total;
    if (pendingTasks) pendingTasks.textContent = pending;
    if (completedTasks) completedTasks.textContent = completed;
    if (progressPercent) progressPercent.textContent = percent + "%";
    if (progressFill) progressFill.style.width = percent + "%";
}

function setupPlanner() {
    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");

    if (!taskForm || !taskInput) {
        return;
    }

    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const taskText = taskInput.value.trim();

        if (taskText === "") {
            return;
        }

        addTask(taskText);
        taskInput.value = "";
        taskInput.focus();
    });
}

function setupNotes() {
    const notesInput = document.getElementById("notesInput");
    const saveNotesBtn = document.getElementById("saveNotesBtn");
    const notesStatus = document.getElementById("notesStatus");

    if (!notesInput || !saveNotesBtn) {
        return;
    }

    notesInput.value = localStorage.getItem(NOTES_KEY) || "";

    saveNotesBtn.addEventListener("click", function() {
        localStorage.setItem(NOTES_KEY, notesInput.value);

        if (notesStatus) {
            notesStatus.textContent = "Notes saved";

            setTimeout(function() {
                notesStatus.textContent = "";
            }, 1800);
        }
    });
}

function setupContactForm() {
    const contactForm = document.getElementById("contactForm");
    const contactStatus = document.getElementById("contactStatus");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        contactForm.reset();

        if (contactStatus) {
            contactStatus.textContent = "Message submitted successfully.";
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    setupPlanner();
    setupNotes();
    setupContactForm();
    renderTasks();
    updateProgress();
});
