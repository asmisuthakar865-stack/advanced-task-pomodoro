const todayDate = document.getElementById("todayDate");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const today = new Date();
todayDate.textContent = today.toDateString();

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});


function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task!");

        return;

    }

    tasks.push({

        text: taskText,

        completed: false

    });

    saveTasks();

    displayTasks();

    taskInput.value = "";

}


function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {

        const li = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        taskText.addEventListener("click", function () {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });

        const buttonBox = document.createElement("div");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function () {

            const newTask = prompt("Edit Task", task.text);

            if (newTask !== null && newTask.trim() !== "") {

                tasks[index].text = newTask.trim();

                saveTasks();
                displayTasks();

            }

        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        buttonBox.appendChild(editBtn);
        buttonBox.appendChild(deleteBtn);

        li.appendChild(taskText);
        li.appendChild(buttonBox);

        taskList.appendChild(li);

    });

    updateCounter();

}


function saveTasks(){

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}

function updateCounter() {

    const completed = tasks.filter(task => task.completed).length;

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}


const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let timer = null;
let timeLeft = 25 * 60;
let endTime = null;


function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


function saveTimer() {

    localStorage.setItem("pomodoroEnd", endTime);

}


startBtn.addEventListener("click", function () {

    if (timer) return;

    if (!endTime) {

        endTime = Date.now() + (timeLeft * 1000);

        saveTimer();

    }

    timer = setInterval(function () {

        timeLeft = Math.max(
            0,
            Math.floor((endTime - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (timeLeft <= 0) {

            clearInterval(timer);

            timer = null;

            endTime = null;

            localStorage.removeItem("pomodoroEnd");

            alert("🎉 Pomodoro Completed!");

        }

    }, 1000);

});


pauseBtn.addEventListener("click", function () {

    if (!timer) return;

    clearInterval(timer);

    timer = null;

    timeLeft = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
    );

    endTime = null;

    localStorage.removeItem("pomodoroEnd");

    updateTimerDisplay();

});


resetBtn.addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

    endTime = null;

    timeLeft = 25 * 60;

    localStorage.removeItem("pomodoroEnd");

    updateTimerDisplay();

});


const savedEndTime = localStorage.getItem("pomodoroEnd");

if (savedEndTime) {

    endTime = Number(savedEndTime);

    timeLeft = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
    );

    updateTimerDisplay();

    if (timeLeft > 0) {

        startBtn.click();

    } else {

        localStorage.removeItem("pomodoroEnd");

    }

} else {

    updateTimerDisplay();

}