//add copyright to footer
let footer = document.querySelector("footer");
let today = new Date();
let thisYear = today.getFullYear();
let copyright = document.createElement("p");

copyright.innerHTML = "&copy; " + thisYear + " Robin Jungwirth";

footer.append(copyright);

//--------------------------------------

//create skills section
const skills = ["JavaScript", "HTML/CSS", "Java", "Spanish", "Japanese"];

let skillsSection = document.getElementById("skills");
//query #skills section for ul instead of entire document
let skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
    let skill = document.createElement("li");
    skill.textContent = skills[i];
    skillsList.appendChild(skill);
}

//--------------------------------------

//message form submission
let messageForm = document.forms["leave_message"];

/*display username with mailto link and their message, then reset form inputs */
messageForm.addEventListener("submit", function(event) {
    /*stop page from refreshing & clearing form values, DOM changes, etc.*/
    event.preventDefault();

    let name = event.target.usersName.value;
    let email = event.target.usersEmail.value;
    let message = event.target.usersMessage.value;

    console.log(`name: ${name}\nemail: ${email}\nmessage: ${message}`);
    
    //display the message in Messages section
    let messageSection = document.querySelector("#messages");
    let messageList = messageSection.querySelector("ul");

    let newMessage = document.createElement("li");
    newMessage.innerHTML = `<p>From <a href="mailto:${email}">${name}</a>:
        <span>"${message}"</span></p>`;

    //create remove button functionality
    let removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";

    removeButton.addEventListener("click", function() { 
        let entry = removeButton.parentNode;
        entry.remove();
    });

    messageList.appendChild(newMessage);
    newMessage.appendChild(removeButton);
    
    messageForm.reset();
});

//--------------------------------------

//fetch & JSON functionality for projects
const projectSection = document.getElementById("projects");
const projectList = projectSection.querySelector("ul");
const repoURL = "https://github.com/yungrovo/";

fetch("https://api.github.com/users/yungrovo/repos")
    .then(response => {
        //check for HTTP errors
        if (!response.ok){
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
    })
    .then(repositories => {
        for(let i=0; i<repositories.length; i++) {
            //create each li
            const project = document.createElement("li");
            //create a link to each repo
            const projectName = document.createElement("a");
            //set text to each repo name
            projectName.innerText = repositories[i].name;
            //set the url for each repo
            projectName.href = `${repoURL}${repositories[i].name}`;
            //append <a> to <li>
            project.appendChild(projectName);
            //append <li> to <ul>
            projectList.appendChild(project);
        }
        console.log(repositories);
    })
    .catch(error => console.error("Error:", error));
