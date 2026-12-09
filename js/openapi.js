//do not forget error handling & catch!!
const API_KEY = "live_IP59DLoDZxP1YeqoaZO3ILggPz0nIHRzJNMKCfwjMmxgf0OozfiIU7mM5QzxgKeh";
let url = "https://api.thedogapi.com/v1/";

const display = document.getElementById("display");

//breed info
/* name, image.url, weight.metric(+kg), 
height.metric(+cm), description, temperament */
function fetchBreed() {
    
    display.innerHTML = "";

    //get a random breed ID number from 1-631
    //change 631 to length of breeds array??
    function getRandomBreedID() {
        return Math.floor(Math.random() * 631) + 1;
    }

    let randomBreedID = getRandomBreedID();
    
    fetch(url+`breeds/${randomBreedID}`, {
            headers: {
                "x-api-key": API_KEY
            }
        }
    )
    .then(response => {
        if(!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
    })
    .then(result => {
        display.innerHTML = 
        `<p><strong>Breed name:</strong> ${result.name}</p>
        <p><strong>Description:</strong> ${result.description}</p>
        <p><strong>Height:</strong> ${result.height.metric} cm</p>
        <p><strong>Weight:</strong> ${result.weight.metric} kg</p>
        <p><strong>Temperament:</strong> ${result.temperament}</p>
        <img class='dog-photo' src='${result.image.url}' alt='A(n) ${result.name} dog'>`;
        //console.log(result);
    })
    .catch(error => console.log(error));
}

function fetchImage() {
    
    //clear data/previously-displayed HTML
    display.innerHTML = "";
    
    //get a random image of a dog (has_breeds includes breed info in result)
    fetch(url+"images/search?limit=1&has_breeds=1", {
            headers: {
                "x-api-key": API_KEY
            }
        }
    )
    .then(response => {
        if(!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
    })
    .then(result => {
        display.innerHTML = 
        `<img class='dog-photo' src='${result[0].url}' id='random-photo'
            alt='A(n) ${result[0].breeds[0].name} dog'>
        <p>Breed: ${result[0].breeds[0].name}</p>`;
        //console.log("result url:" + result[0].url);
        //console.log("result breed name: " + result[0].breeds[0].name);
    })
    .catch(error => console.log(error));
}

//btn-breed, btn-image
document.getElementById("btn-breed")
.addEventListener("click", fetchBreed);

document.getElementById("btn-image")
.addEventListener("click", fetchImage);

//create footer
let footer = document.createElement("footer");
let today = new Date();
let thisYear = today.getFullYear();
let copyright = document.createElement("p");

copyright.innerHTML = "&copy; Robin Jungwirth " + thisYear;

document.body.append(footer);
footer.append(copyright);