// =========================
// SELECT ELEMENTS
// =========================

const taskInput =
  document.getElementById("taskInput");

const taskDate =
  document.getElementById("taskDate");

const taskTime =
  document.getElementById("taskTime");

const addTaskBtn =
  document.getElementById("addTaskBtn");

const taskList =
  document.getElementById("taskList");

const filterButtons =
  document.querySelectorAll(
    ".filter-section button"
  );

// =========================
// APP STATE
// =========================

let tasks = JSON.parse(
  localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

// =========================
// SAVE TASKS
// =========================

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

// =========================
// RENDER TASKS
// =========================

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  // FILTER LOGIC

  if(currentFilter === "active"){

    filteredTasks = tasks.filter(
      task => !task.completed
    );

  }

  if(currentFilter === "completed"){

    filteredTasks = tasks.filter(
      task => task.completed
    );

  }

  // CREATE TASK ELEMENTS

  filteredTasks.forEach(task => {

    const li =
      document.createElement("li");

    li.classList.add("task-item");

    if(task.completed){

      li.classList.add("completed");

    }

    li.dataset.id = task.id;

    li.innerHTML = `

      <div class="task-content">

        <h3>${task.text}</h3>

        <p>
          📅 ${task.date || "No Date"}
        </p>

        <p>
          ⏰ ${task.time || "No Time"}
        </p>

      </div>

      <div class="actions">

        <button class="complete-btn">
          ✓
        </button>

        <button class="edit-btn">
          Edit
        </button>

        <button class="delete-btn">
          Delete
        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

}

// =========================
// ADD TASK
// =========================

function addTask(){

  const text =
    taskInput.value.trim();

  if(text === "") return;

  const newTask = {

    id:Date.now(),

    text:text,

    date:taskDate.value,

    time:taskTime.value,

    completed:false

  };

  tasks.push(newTask);

  saveTasks();

  renderTasks();

  // CLEAR INPUTS

  taskInput.value = "";
  taskDate.value = "";
  taskTime.value = "";

}

// =========================
// ADD TASK EVENT
// =========================

addTaskBtn.addEventListener(
  "click",
  addTask
);

// ENTER KEY SUPPORT

taskInput.addEventListener(
  "keypress",
  function(event){

    if(event.key === "Enter"){

      addTask();

    }

  }
);

// =========================
// EVENT DELEGATION
// =========================

taskList.addEventListener(
  "click",
  function(event){

    const taskItem =
      event.target.closest(".task-item");

    const taskId =
      Number(taskItem.dataset.id);

    // COMPLETE TASK

    if(
      event.target.classList.contains(
        "complete-btn"
      )
    ){

      tasks = tasks.map(task => {

        if(task.id === taskId){

          task.completed =
            !task.completed;

        }

        return task;

      });

    }

    // DELETE TASK

    if(
      event.target.classList.contains(
        "delete-btn"
      )
    ){

      tasks = tasks.filter(
        task => task.id !== taskId
      );

    }

    // EDIT TASK

    if(
      event.target.classList.contains(
        "edit-btn"
      )
    ){

      const updatedText =
        prompt("Edit your task");

      if(updatedText){

        tasks = tasks.map(task => {

          if(task.id === taskId){

            task.text = updatedText;

          }

          return task;

        });

      }

    }

    saveTasks();

    renderTasks();

  }
);

// =========================
// FILTER BUTTONS
// =========================

filterButtons.forEach(button => {

  button.addEventListener(
    "click",
    function(){

      // REMOVE ACTIVE CLASS

      filterButtons.forEach(btn => {

        btn.classList.remove(
          "active-filter"
        );

      });

      // ADD ACTIVE CLASS

      button.classList.add(
        "active-filter"
      );

      currentFilter =
        button.dataset.filter;

      renderTasks();

    }
  );

});

// =========================
// INITIAL RENDER
// =========================

renderTasks();