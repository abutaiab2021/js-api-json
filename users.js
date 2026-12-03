function loadUsers() {
  const url = "https://jsonplaceholder.typicode.com/users";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayUsers(data);
    });
}

// {
//     "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz",
//     "address": {
//         "street": "Kulas Light",
//         "suite": "Apt. 556",
//         "city": "Gwenborough",
//         "zipcode": "92998-3874",
//         "geo": {
//             "lat": "-37.3159",
//             "lng": "81.1496"
//         }
//     },
//     "phone": "1-770-736-8031 x56442",
//     "website": "hildegard.org",
//     "company": {
//         "name": "Romaguera-Crona",
//         "catchPhrase": "Multi-layered client-server neural-net",
//         "bs": "harness real-time e-markets"
//     }
// }

// dispaly ui
function displayUsers(users) {
  //   console.log(users[4].address.street);
  //   console.log(users[4]);
  const usersContainer = document.getElementById("users-container");
  usersContainer.innerHTML = "";

  //   single user
  users.forEach((user) => {
    // console.log(user);
    const userCard = document.createElement("div");
    userCard.innerHTML = `
    <div class="user-card">
        <div>
          <h4>
            Id: ${user.id} <br />
            Name: ${user.name} <br />
            Use Name: ${user.username} <br />
            Email: ${user.email}
          </h4>
        </div>
        <div>
          <p>Address :</p>
          <ul>
            <li>Street: ${users[4].address.street}</li>
            <li>City: ${users[4].address.city}</li>
            <li>Zipcode: ${users[4].address.zipcode}</li>
          </ul>
        </div>
    </div>
    `;

    // add card into card container
    usersContainer.appendChild(userCard);
  });
}

// call load users function
loadUsers();
