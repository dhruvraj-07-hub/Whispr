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
        description: description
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