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

        let currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (category === "" || title === "" || description === "") {
            alert("Please fill in all the fields!");
        }
        else {
            let newPost = {
                category: category,
                title: title,
                description: description,
                author: currentUser.whisprId,
                comments: [],
                upvotes: 0,
                downvotes: 0,
                userVote: null
            };

            let posts = getSavedPosts();

            posts.push(newPost);

            savePosts(posts);

            alert("Your post has been saved!");

window.location.href = "feed.html";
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

            if (savedPosts[i].type === "poll") {

                let authorLabel = document.createElement("p");

                let authorText = document.createElement("strong");

                authorText.textContent = "Posted by @" + (savedPosts[i].author || "Unknown");

                authorLabel.appendChild(authorText);

                postCard.appendChild(authorLabel);

                let pollQuestion = document.createElement("h3");

                pollQuestion.textContent = savedPosts[i].question;

                postCard.appendChild(pollQuestion);

                let optionsContainer = document.createElement("div");

                let totalVotes = savedPosts[i].votes.reduce((total, vote) => total + vote, 0);

                for (let j = 0; j < savedPosts[i].options.length; j++) {

                    let optionLabel = document.createElement("label");

                    let radioButton = document.createElement("input");

                    optionLabel.classList.add("poll-option-label");

                    radioButton.classList.add("poll-radio");

                    radioButton.type = "radio";
                    radioButton.name = "poll-" + i;
                    radioButton.value = j;

                    optionLabel.appendChild(radioButton);

                    optionLabel.appendChild(document.createTextNode(savedPosts[i].options[j]));

                    let percentage = totalVotes === 0
                        ? 0
                        : Math.round((savedPosts[i].votes[j] / totalVotes) * 100);

                    let voteCount = document.createElement("span");

                    voteCount.textContent = " - " + savedPosts[i].votes[j] + " votes (" + percentage + "%)";

                    optionLabel.appendChild(voteCount);

                    let progressContainer = document.createElement("div");

                    progressContainer.classList.add("poll-progress-container");

                    let progressBar = document.createElement("div");

                    progressBar.classList.add("poll-progress-bar");

                    progressBar.style.width = percentage + "%";

                    progressContainer.appendChild(progressBar);

                    optionsContainer.appendChild(progressContainer);

                    optionsContainer.appendChild(optionLabel);

                    optionsContainer.appendChild(document.createElement("br"));

                }

                postCard.appendChild(optionsContainer);

                let voteButton = document.createElement("button");

                voteButton.textContent = "Vote";

                voteButton.classList.add("vote-btn");

                postCard.appendChild(voteButton);

                if (savedPosts[i].userVoted === true) {

                    voteButton.disabled = true;
                    voteButton.textContent = "Already Voted";

                }
                else {

                    voteButton.addEventListener("click", () => {

                        let selectedOption = document.querySelector(
                            'input[name="poll-' + i + '"]:checked'
                        );

                        if (selectedOption === null) {

                            alert("Please select an option first.");

                            return;

                        }

                        let selectedIndex = Number(selectedOption.value);

                        savedPosts[i].votes[selectedIndex]++;

                        savedPosts[i].userVoted = true;

                        savePosts(savedPosts);

                        window.location.reload();

                    });

                }

                let pollCategory = document.createElement("p");

                let categoryName = savedPosts[i].category;

                categoryName = categoryName.replace("-", " ");

                categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

                let categoryLabel = document.createElement("strong");

                categoryLabel.textContent = "Category: ";

                pollCategory.appendChild(categoryLabel);

                pollCategory.appendChild(document.createTextNode(categoryName));

                postCard.appendChild(pollCategory);

            }
            else {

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

                let authorLabel = document.createElement("p");

                let authorText = document.createElement("strong");

                authorText.textContent = "Posted by @" + (savedPosts[i].author || "Unknown");

                authorLabel.appendChild(authorText);

                postCard.appendChild(authorLabel);

                let postLink = document.createElement("a");
                postLink.href = "post-details.html?index=" + i;
                postLink.textContent = "Read Full Discussion";
                postCard.appendChild(postLink);
            }

            let bookmarkButton = document.createElement("button");

            bookmarkButton.textContent = "Bookmark";

            bookmarkButton.classList.add("bookmark-btn");

            postCard.appendChild(bookmarkButton);

            if (savedPosts[i].isBookmarked === true) {

                bookmarkButton.textContent = "Remove Bookmark";

            }

            bookmarkButton.addEventListener("click", () => {

                savedPosts[i].isBookmarked = !savedPosts[i].isBookmarked;

                savePosts(savedPosts);

                window.location.reload();

            });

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

        // CONVERT OLD COMMENTS TO NEW FORMAT

for (let i = 0; i < selectedPost.comments.length; i++) {

    if (typeof selectedPost.comments[i] === "string") {

        selectedPost.comments[i] = {
            text: selectedPost.comments[i],
            author: "Unknown"
        };

    }

}

savePosts(savedPosts);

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

                commentElement.textContent = "@" + selectedPost.comments[i].author + ": " + selectedPost.comments[i].text;

                commentElement.classList.add("comment-item");

                commentsContainer.appendChild(commentElement);
            }
            if (commentSubmit !== null && commentInput !== null && commentsContainer !== null) {

                commentSubmit.addEventListener("click", () => {

                    let commentText = commentInput.value.trim();

                    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

                    if (commentText === "") {
                        alert("Please write a comment!");
                    }
                    else {
                        let newComment = {
                            text: commentText,
                            author: currentUser.whisprId
                        };

                        selectedPost.comments.push(newComment);

                        savePosts(savedPosts);

                        let commentElement = document.createElement("p");

                        commentElement.textContent = "@" + currentUser.whisprId + ": " + commentText;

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

// POLL FORM VISIBILITY

let showPollFormButton = document.getElementById("show-poll-form");
let pollForm = document.getElementById("poll-form");
let cancelPollButton = document.getElementById("cancel-poll");

if (showPollFormButton !== null && pollForm !== null) {

    showPollFormButton.addEventListener("click", () => {

        pollForm.style.display = "block";
        showPollFormButton.style.display = "none";

    });

}

if (cancelPollButton !== null && pollForm !== null) {

    cancelPollButton.addEventListener("click", () => {

        pollForm.style.display = "none";
        showPollFormButton.style.display = "block";

    });

}

// ADD POLL OPTIONS

let addOptionButton = document.getElementById("add-option-btn");
let pollOptions = document.getElementById("poll-options");

if (addOptionButton !== null && pollOptions !== null) {

    addOptionButton.addEventListener("click", () => {

        let existingOptions = pollOptions.querySelectorAll(".poll-option");

        if (existingOptions.length < 4) {

            let newOption = document.createElement("input");

            newOption.type = "text";
            newOption.className = "poll-option";
            newOption.placeholder = "Option " + (existingOptions.length + 1);
            newOption.required = true;

            pollOptions.appendChild(newOption);

        } else {

            alert("You can add a maximum of 4 options.");

        }

    });

}

// CREATE POLL

let pollCategory = document.getElementById("poll-category");
let pollQuestionInput = document.getElementById("poll-question");
let pollOptionInputs = document.querySelectorAll(".poll-option");

if (pollForm !== null) {

    pollForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let category = pollCategory.value;

        let currentUser = JSON.parse(localStorage.getItem("currentUser"));

        let question = pollQuestionInput.value.trim();

        let options = [];

        let optionInputs = pollForm.querySelectorAll(".poll-option");

        for (let i = 0; i < optionInputs.length; i++) {

            options.push(optionInputs[i].value.trim());

        }

        if (question === "" || options.some(option => option === "")) {

            alert("Please fill in the question and all options.");

            return;

        }

        let newPoll = {

            type: "poll",

            category: category,

            author: currentUser.whisprId,

            question: question,

            options: options,

            votes: options.map(() => 0),

            userVoted: false

        };

        let savedPosts = getSavedPosts();

        savedPosts.push(newPoll);

        savePosts(savedPosts);

        pollForm.reset();

        pollForm.style.display = "none";

        showPollFormButton.style.display = "block";

        window.location.reload();

    });

}

// BOOKMARKS PAGE

let bookmarksContainer = document.getElementById("bookmarks-container");

if (bookmarksContainer !== null) {

    let savedPosts = getSavedPosts();

    let bookmarkedPosts = savedPosts.filter(post => post.isBookmarked === true);

    if (bookmarkedPosts.length === 0) {

        bookmarksContainer.textContent = "You haven't bookmarked anything yet.";

        bookmarksContainer.classList.add("empty-feed-message");

    }
    else {

        for (let i = 0; i < bookmarkedPosts.length; i++) {

            let postCard = document.createElement("article");

            postCard.className = "post-card";

            let postTitle = document.createElement("h3");

            if (bookmarkedPosts[i].type === "poll") {

                postTitle.textContent = bookmarkedPosts[i].question;

            }
            else {

                postTitle.textContent = bookmarkedPosts[i].title;

            }

            postCard.appendChild(postTitle);

            let postCategory = document.createElement("p");

            let categoryName = bookmarkedPosts[i].category;

            categoryName = categoryName.replace("-", " ");

            categoryName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

            postCategory.textContent = "Category: " + categoryName;

            postCard.appendChild(postCategory);

            if (bookmarkedPosts[i].type !== "poll") {

                let postDescription = document.createElement("p");

                postDescription.textContent = bookmarkedPosts[i].description;

                postCard.appendChild(postDescription);

            }

            if (bookmarkedPosts[i].type === "poll") {

                let pollOptions = document.createElement("p");

                pollOptions.textContent = "Options: " + bookmarkedPosts[i].options.join(", ");

                postCard.appendChild(pollOptions);

            }

            let removeBookmarkButton = document.createElement("button");

            removeBookmarkButton.textContent = "Remove Bookmark";

            removeBookmarkButton.addEventListener("click", () => {

                let originalIndex = savedPosts.indexOf(bookmarkedPosts[i]);

                savedPosts[originalIndex].isBookmarked = false;

                savePosts(savedPosts);

                window.location.reload();

            });

            postCard.appendChild(removeBookmarkButton);

            bookmarksContainer.appendChild(postCard);

            let separator = document.createElement("hr");

            bookmarksContainer.appendChild(separator);

        }

    }

}

// REGISTRATION FORM VALIDATION

let registerForm = document.getElementById("register-form");

if (registerForm !== null) {

    registerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();

        let whisprId = document.getElementById("whispr-id").value.trim();

        let email = document.getElementById("email").value.trim();

        let password = document.getElementById("password").value;

        let confirmPassword = document.getElementById("confirm-password").value;

        if (name === "") {

            alert("Please enter your full name.");
            return;

        }

        if (!/^[A-Za-z0-9_]{3,20}$/.test(whisprId)) {
            alert("Whispr ID must be 3-20 characters and contain only letters, numbers, or underscores.");
            return;
        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let newUser = {
            name: name,
            email: email,
            whisprId: whisprId
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration form validated successfully!");
        window.location.href = "feed.html";
    });

}

// LOGIN FORM VALIDATION

let loginForm = document.getElementById("login-form");

if (loginForm !== null) {

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        let email = document.getElementById("email").value.trim();

        let password = document.getElementById("password").value;

        if (email === "" || password === "") {

            alert("Please enter both email and password.");
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let loggedInUser = users.find(user => user.email === email);

        if (loggedInUser === undefined) {

            alert("No registered user found with this email.");
            return;

        }

        localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

        alert("Welcome, " + loggedInUser.whisprId + "!");
        window.location.href = "feed.html";
    });

}

// LOGOUT FUNCTIONALITY

let logoutButton = document.getElementById("logout-btn");

if (logoutButton !== null) {

    logoutButton.addEventListener("click", (event) => {

        event.preventDefault();

        localStorage.removeItem("currentUser");

        window.location.href = "index.html";

    });

}