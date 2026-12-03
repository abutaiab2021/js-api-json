function loadTodo() {
  const url = "https://jsonplaceholder.typicode.com/todos";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayTodo(data);
    });
}

function displayTodo(todos) {
  // get container
  const todoContainer = document.getElementById("todo-container");
  todoContainer.innerHTML = "";

  //   loop apply for every single todo list
  todos.forEach((todo) => {
    const todoCard = document.createElement("div");
    // data set in card using templete string and daynamically
    todoCard.innerHTML = `
    <div class="todo-card">
        <p>${
          todo.completed === true
            ? `<i class="fa-solid fa-square-check"></i>`
            : `<i class="fa-regular fa-square-check"></i>`
        }
        </p>
        <h4>${todo.title}</h4>
      </div>
    `;
    //   add to todo container
    todoContainer.appendChild(todoCard);
  });
}

// todo function call
loadTodo();
