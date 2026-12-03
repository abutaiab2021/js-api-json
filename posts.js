function loadPost() {
  const url = "https://jsonplaceholder.typicode.com/posts";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayPost(data);
    });
}

function displayPost(posts) {
  // 1. get the post container
  const postContainer = document.getElementById("post-container");
  postContainer.innerHTML = "";
  //   loop way no-->3
  posts.forEach((post) => {
    //  2. create a post card
    const postCard = document.createElement("div");
    postCard.innerHTML = `
    <div class="post-card">
        <h2>${post.title}</h2>
        <p>
          ${post.body}
        </p>
    </div>
    `;

    // 3. add post card to container
    postContainer.appendChild(postCard);
  });
}

loadPost();
