function loadComments() {
  const url = "https://jsonplaceholder.typicode.com/comments";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayComments(data);
    });
}

// {
//     "postId": 1,
//     "id": 1,
//     "name": "id labore ex et quam laborum",
//     "email": "Eliseo@gardner.biz",
//     "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium"
// }

// display in ul
function displayComments(comments) {
  // get comment container
  const commentContainer = document.getElementById("comment-container");
  commentContainer.innerHTML = "";

  //   all comment card create daynamically
  comments.forEach((comment) => {
    const commentCard = document.createElement("div");
    commentCard.innerHTML = `
     <div class="comment-card">
        <h4>Id: ${comment.id}</h4>
        <p>Name : ${comment.name}</p>
        <h4>Email : ${comment.email}</h4>
        <p>
          Details : ${comment.body}
        </p>
      </div>
     `;
    //  add to container
    commentContainer.appendChild(commentCard);
  });
}

// load function call because all comments initially show
loadComments();
