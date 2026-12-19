let heading = document.getElementById("main-heading");

if (heading !== null) {

    console.log(heading);

    heading.textContent = "Your Campus. Your Voice. Your Whispr!";
    heading.style.color = "teal";
    heading.style.fontSize = "50px";

}
let tagline = document.querySelector("#tagline");

console.log(tagline);

let welcomeButton = document.getElementById("welcome-btn");

if (welcomeButton !== null) {

    welcomeButton.addEventListener("click", () => {
        heading.textContent = "Welcome to your anonymous campus community!";
    });

}

let nameInput = document.getElementById("student-name");
let submitButton = document.getElementById("submit-name");
let output = document.getElementById("output");

if (submitButton !== null) {

    submitButton.addEventListener("click", () => {

        let studentName = nameInput.value.trim();

        if (studentName === "") {
            output.textContent = "Please enter your name!";
        }
        else {
            output.textContent = "Welcome, " + studentName + "!";
        }

    });

}

let postForm = document.getElementById("post-form");

if (postForm !== null) {

    let categoryInput = document.getElementById("category");
    let titleInput = document.getElementById("post-title");
    let descriptionInput = document.getElementById("post-description");

    postForm.addEventListener("submit", (event) => {
        event.preventDefault();

        let category = categoryInput.value;
        let title = titleInput.value.trim();
        let description = descriptionInput.value.trim();

        if (category === "" || title === "" || description === "") {
            alert("Please fill in all the fields!");
        }
        else {
    let newPost = {
    category: category,
    title: title,
    description: description,
    comments: [],
    upvotes: 0,
    downvotes: 0,
    userVote: null
};

    let posts = JSON.parse(localStorage.getItem("posts"));

    if (posts === null) {
        posts = [];
    }

    posts.push(newPost);

    let postString = JSON.stringify(posts);

    localStorage.setItem("posts", postString);

    alert("Your post has been saved!");

    postForm.reset();
}
    });

}

let postsContainer = document.getElementById("posts-container");

if (postsContainer !== null) {

    let savedPosts = JSON.parse(localStorage.getItem("posts"));

if (savedPosts === null) {
    savedPosts = [];
}

if (savedPosts.length === 0) {

    postsContainer.textContent = "No discussions yet. Be the first to start one!";

    postsContainer.classList.add("empty-feed-message");

}
else {

        for (let i = 0; i < savedPosts.length; i++) {

            let postCard = document.createElement("article");

postCard.className = "post-card";

postCard.dataset.category = savedPosts[i].category;

let postTitle = document.createElement("h3");
postTitle.textContent = savedPosts[i].title;
postCard.appendChild(postTitle);

let postCategory = document.createElement("p");

let categoryName = savedPosts[i].category;
categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

postCategory.innerHTML = "<strong>Category:</strong> " + categoryName;
postCard.appendChild(postCategory);

let postDescription = document.createElement("p");
postDescription.textContent = savedPosts[i].description;
postCard.appendChild(postDescription);

let anonymousLabel = document.createElement("p");

let anonymousText = document.createElement("strong");

anonymousText.textContent = "Posted anonymously";

anonymousLabel.appendChild(anonymousText);

postCard.appendChild(anonymousLabel);

let postLink = document.createElement("a");
postLink.href = "post-details.html?index=" + i;
postLink.textContent = "Read Full Discussion";
postCard.appendChild(postLink);

let deleteButton = document.createElement("button");

deleteButton.textContent = "Delete Post";

deleteButton.classList.add("delete-post-btn");

postCard.appendChild(deleteButton);

deleteButton.addEventListener("click", () => {

    let confirmDelete = confirm("Are you sure you want to delete this post?");

    if (confirmDelete) {

        savedPosts.splice(i, 1);

        localStorage.setItem("posts", JSON.stringify(savedPosts));

        window.location.reload();

    }

});

postsContainer.appendChild(postCard);

let separator = document.createElement("hr");
postsContainer.appendChild(separator);

        }

    }

}

let categoryButtons = document.querySelectorAll(".category-btn");

let postCards = document.querySelectorAll(".post-card");

for (let i = 0; i < categoryButtons.length; i++) {

    categoryButtons[i].addEventListener("click", () => {

        let selectedCategory = categoryButtons[i].dataset.category;

        for (let j = 0; j < postCards.length; j++) {

            let postCategory = postCards[j].dataset.category;

            if (selectedCategory === "all" || selectedCategory === postCategory) {
                postCards[j].style.display = "";
            }
            else {
                postCards[j].style.display = "none";
            }

        }

    });

}

let postDetailsContainer = document.getElementById("dynamic-post-details");

postDetailsContainer.classList.add("post-details-card");

if (postDetailsContainer !== null) {

    let urlParams = new URLSearchParams(window.location.search);

    let postIndex = urlParams.get("index");

    let savedPosts = JSON.parse(localStorage.getItem("posts"));

    if (savedPosts !== null && postIndex !== null) {

        let selectedPost = savedPosts[Number(postIndex)];
        if (selectedPost.comments === undefined) {
    selectedPost.comments = [];
}

if (selectedPost.upvotes === undefined) {
    selectedPost.upvotes = 0;
}

if (selectedPost.downvotes === undefined) {
    selectedPost.downvotes = 0;
}

if (selectedPost.userVote === undefined) {
    selectedPost.userVote = null;
}
localStorage.setItem("posts", JSON.stringify(savedPosts));
let commentsContainer = document.getElementById("comments-container");
commentsContainer.classList.add("comments-list");

let commentInput = document.getElementById("comment-input");
let commentSubmit = document.getElementById("comment-submit");
if (commentsContainer !== null) {

    for (let i = 0; i < selectedPost.comments.length; i++) {

        let commentElement = document.createElement("p");

        commentElement.textContent = selectedPost.comments[i];
        commentElement.classList.add("comment-item");

        commentsContainer.appendChild(commentElement);
    }
    if (commentSubmit !== null && commentInput !== null && commentsContainer !== null) {

    commentSubmit.addEventListener("click", () => {

        let commentText = commentInput.value.trim();

        if (commentText === "") {
            alert("Please write a comment!");
        }
        else {
            selectedPost.comments.push(commentText);

            localStorage.setItem("posts", JSON.stringify(savedPosts));

            let commentElement = document.createElement("p");
            commentElement.textContent = commentText;
            commentElement.classList.add("comment-item");

            commentsContainer.appendChild(commentElement);

            commentInput.value = "";
        }
    });
}
}
        console.log(selectedPost);
        let postTitle = document.createElement("h2");

postTitle.textContent = selectedPost.title;

postDetailsContainer.appendChild(postTitle);
let postCategory = document.createElement("p");

let categoryName = selectedPost.category;

categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

postCategory.innerHTML = "<strong>Category:</strong> " + categoryName;

postDetailsContainer.appendChild(postCategory);
let postDescription = document.createElement("p");

postDescription.textContent = selectedPost.description;

postDetailsContainer.appendChild(postDescription);
let anonymousLabel = document.createElement("p");

anonymousLabel.textContent = "Posted anonymously";

postDetailsContainer.appendChild(anonymousLabel);

let voteCount = document.createElement("p");
voteCount.textContent = "Upvotes: " + selectedPost.upvotes +
    " | Downvotes: " + selectedPost.downvotes;

    voteCount.classList.add("vote-count");

postDetailsContainer.appendChild(voteCount);

let upvoteButton = document.createElement("button");
upvoteButton.textContent = "▲ Upvote";
upvoteButton.classList.add("upvote-btn");

postDetailsContainer.appendChild(upvoteButton);

upvoteButton.addEventListener("click", () => {

    if (selectedPost.userVote === "upvote") {
        return;
    }

    if (selectedPost.userVote === "downvote") {
        selectedPost.downvotes--;
    }

    selectedPost.upvotes++;

    selectedPost.userVote = "upvote";

    localStorage.setItem("posts", JSON.stringify(savedPosts));

    voteCount.textContent = "Upvotes: " + selectedPost.upvotes +
        " | Downvotes: " + selectedPost.downvotes;

});

let downvoteButton = document.createElement("button");
downvoteButton.textContent = "▼ Downvote";
downvoteButton.classList.add("downvote-btn");

postDetailsContainer.appendChild(downvoteButton);

downvoteButton.addEventListener("click", () => {

    if (selectedPost.userVote === "downvote") {
        return;
    }

    if (selectedPost.userVote === "upvote") {
        selectedPost.upvotes--;
    }

    selectedPost.downvotes++;

    selectedPost.userVote = "downvote";

    localStorage.setItem("posts", JSON.stringify(savedPosts));

    voteCount.textContent = "Upvotes: " + selectedPost.upvotes +
        " | Downvotes: " + selectedPost.downvotes;

});

    }

}