// REUSABLE LOCAL STORAGE FUNCTIONS

function getSavedPosts() {
    try {
        let posts = JSON.parse(localStorage.getItem("posts"));

        if (!Array.isArray(posts)) {
            posts = [];
        }

        return posts;
    }
    catch (error) {
        console.error("Error reading saved posts:", error);
        return [];
    }
}
function savePosts(posts) {
    localStorage.setItem("posts", JSON.stringify(posts));
}

// CREATE POST PAGE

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

            let posts = getSavedPosts();

            posts.push(newPost);

            savePosts(posts);

            alert("Your post has been saved!");

            postForm.reset();
        }
    });

}

// FEED PAGE

let postsContainer = document.getElementById("posts-container");

let searchInput = document.getElementById("post-search");

if (postsContainer !== null) {

    let savedPosts = getSavedPosts();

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

            let categoryLabel = document.createElement("strong");

            categoryLabel.textContent = "Category: ";

            postCategory.appendChild(categoryLabel);

            postCategory.appendChild(document.createTextNode(categoryName));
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

                    savePosts(savedPosts);

                    window.location.reload();

                }

            });

            postsContainer.appendChild(postCard);

            let separator = document.createElement("hr");
            postsContainer.appendChild(separator);

        }

    }

}

// CATEGORY FILTERS

let selectedCategory = "all";

let categoryButtons = document.querySelectorAll(".category-btn");

let postCards = document.querySelectorAll(".post-card");

let foundPost = false;

function filterPosts() {

    for (let i = 0; i < postCards.length; i++) {

        let postText = postCards[i].textContent.toLowerCase();
        let searchText = searchInput.value.toLowerCase();

        let matchesSearch = postText.includes(searchText);

        let matchesCategory = selectedCategory === "all" ||
            postCards[i].dataset.category === selectedCategory;

       if (matchesSearch && matchesCategory) {
    postCards[i].style.display = "";
    foundPost = true;
} else {
            postCards[i].style.display = "none";
        }
    }

    let noResultsMessage = document.getElementById("no-results-message");

if (!foundPost) {
    noResultsMessage.style.display = "block";
} else {
    noResultsMessage.style.display = "none";
}

}

if (searchInput !== null) {
    searchInput.addEventListener("input", filterPosts);
}

for (let i = 0; i < categoryButtons.length; i++) {

    categoryButtons[i].addEventListener("click", () => {

        selectedCategory = categoryButtons[i].dataset.category;

        filterPosts();

    });

}

// POST DETAILS PAGE

let postDetailsContainer = document.getElementById("dynamic-post-details");

if (postDetailsContainer !== null) {

    postDetailsContainer.classList.add("post-details-card");

    let urlParams = new URLSearchParams(window.location.search);

    let postIndex = urlParams.get("index");
    let postIndexNumber = Number(postIndex);

    let savedPosts = getSavedPosts();

    if (
        postIndex !== null &&
        postIndex.trim() !== "" &&
        Number.isInteger(postIndexNumber) &&
        postIndexNumber >= 0 &&
        savedPosts[postIndexNumber] !== undefined
    ) {

        let selectedPost = savedPosts[postIndexNumber];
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
        savePosts(savedPosts);

        let commentsContainer = document.getElementById("comments-container");

        let commentInput = document.getElementById("comment-input");
        let commentSubmit = document.getElementById("comment-submit");

        if (commentsContainer !== null) {

            commentsContainer.classList.add("comments-list");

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

                        savePosts(savedPosts);

                        let commentElement = document.createElement("p");
                        commentElement.textContent = commentText;
                        commentElement.classList.add("comment-item");

                        commentsContainer.appendChild(commentElement);

                        commentInput.value = "";
                    }
                });
            }
        }

        let postTitle = document.createElement("h2");

        postTitle.textContent = selectedPost.title;

        postDetailsContainer.appendChild(postTitle);
        let postCategory = document.createElement("p");

        let categoryName = selectedPost.category;

        categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

        let categoryLabel = document.createElement("strong");

        categoryLabel.textContent = "Category: ";

        postCategory.appendChild(categoryLabel);

        postCategory.appendChild(document.createTextNode(categoryName));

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

            savePosts(savedPosts);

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

            savePosts(savedPosts);

            voteCount.textContent = "Upvotes: " + selectedPost.upvotes +
                " | Downvotes: " + selectedPost.downvotes;

        });

    }
    else {
        postDetailsContainer.textContent = "This discussion is no longer available.";
    }

}