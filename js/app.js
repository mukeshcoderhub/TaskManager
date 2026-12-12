const form = document.querySelector("form");
const taskDiv = document.querySelector("#taskDiv");
const noTasksDiv = document.querySelector("#noTasks");
const deleteTask = document.querySelector("#deleteTask");
const totalTextDiv = document.querySelector("#total");
const completedTextDiv = document.querySelector("#completed");
const pendingTextDiv = document.querySelector("#pending");
const allFilterBtn = document.querySelector("#allFilter");
const completedFilterBtn = document.querySelector("#completedFilter");
const pendingFilterBtn = document.querySelector("#pendingFilter");
let taskScreen = "all";

allFilterBtn.addEventListener("click", () => {
  taskScreen = "all";
  allFilterBtn.classList.add("filter-active");
  completedFilterBtn.classList.remove("filter-active");
  pendingFilterBtn.classList.remove("filter-active");
  getTasksData();
});
completedFilterBtn.addEventListener("click", () => {
  taskScreen = "completed";
  allFilterBtn.classList.remove("filter-active");
  completedFilterBtn.classList.add("filter-active");
  pendingFilterBtn.classList.remove("filter-active");
  getTasksData();
});
pendingFilterBtn.addEventListener("click", () => {
  taskScreen = "pending";
  allFilterBtn.classList.remove("filter-active");
  completedFilterBtn.classList.remove("filter-active");
  pendingFilterBtn.classList.add("filter-active");
  getTasksData();
});

//add task
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (e.target[0].value.trim()) {
    const newTask = {
      task: e.target[0].value,
      isCompleted: false,
      id: Date.now(),
    };

    let tasksData = JSON.parse(localStorage.getItem("TasksData")) || [];

    let updatedData = [...tasksData, newTask];

    localStorage.setItem("TasksData", JSON.stringify(updatedData));
    e.target[0].value = "";
    getTasksData();
  }
});

function getNeededTaskDataAccToScreen(tasks) {
  if (taskScreen == "all") {
    return tasks;
  } else if (taskScreen == "completed") {
    return tasks.filter((task) => task.isCompleted);
  } else {
    return tasks.filter((task) => !task.isCompleted);
  }
}

// get tasks
const getTasksData = () => {
  const tasksdata = JSON.parse(localStorage.getItem("TasksData")) || [];
  const neededTaskDataScreen = getNeededTaskDataAccToScreen(tasksdata);

  totalTextDiv.textContent = tasksdata.length;
  const completedTaskData = tasksdata.filter((task) => task.isCompleted);
  completedTextDiv.textContent = completedTaskData.length;
  pendingTextDiv.textContent = tasksdata.length - completedTaskData.length;

  if (!neededTaskDataScreen || neededTaskDataScreen.length === 0) {
    taskDiv.innerHTML = "";
    taskDiv.append(noTasksDiv);
    noTasksDiv.style.display = "flex";
  } else {
    noTasksDiv.style.display = "none";
    taskDiv.innerHTML = "";
    neededTaskDataScreen.forEach((e) => {
      const newTaskBox = document.createElement("div");
      newTaskBox.classList.add("task");
      newTaskBox.dataset.id = e.id;
      newTaskBox.innerHTML = `<div class="box">
            <input class="completeBtn" type="checkbox" ${e.isCompleted ? "checked" : " "} />
           <p ${e.isCompleted ? 'style="text-decoration: line-through;' : ""}">${e.task}</p>
          </div>
          <button class="deleteTask"><i class="fa-solid fa-trash"></i></button>`;
      taskDiv.append(newTaskBox);
    });
  }
};

taskDiv.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".deleteTask");
  const completeBtn = e.target.closest(".completeBtn");
  if (completeBtn) {
    const completeDiv = e.target.closest(".task");
    const id = Number(completeDiv.dataset.id);

    const tasksData = JSON.parse(localStorage.getItem("TasksData")) || [];
    const updatedData = tasksData.map((e) => {
      if (e.id === id) {
        return { ...e, isCompleted: !e.isCompleted };
      } else return e;
    });

    localStorage.setItem("TasksData", JSON.stringify(updatedData));
    getTasksData();
  }

  if (deleteBtn) {
    const deleteDiv = e.target.closest(".task");
    const id = Number(deleteDiv.dataset.id);

    const tasksData = JSON.parse(localStorage.getItem("TasksData")) || [];
    const updatedData = tasksData.filter((task) => task.id !== id);

    localStorage.setItem("TasksData", JSON.stringify(updatedData));
    getTasksData();
  }
});
getTasksData();
