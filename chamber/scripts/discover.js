import {places} from '../data/places.mjs';
console.log(places);
const discover = document.querySelector(".discover");
places.forEach(place=>{
    let section = document.createElement("section");
    section.id = "interesting"

    let address = document.createElement("address");
    address.textContent = place.address;
    address.classList.add("address");

    let description = document.createElement("p");
    description.textContent = place.description;
    description.classList.add("description");

    let name = document.createElement("h2");
    name.textContent = place.name;
    name.classList.add("name");

    let button = document.createElement("button");
    button.textContent = "Learn More";
    button.classList.add("button-interesting");

    let figure = document.createElement("figure");
    let image = document.createElement("img");
    image.src = place.photoUrl;
    image.alt = place.name;
    image.loading = "lazy"
    figure.classList.add("image-interesting");
    figure.appendChild(image)



    section.appendChild(address);
    section.appendChild(description);
    section.appendChild(name);
    section.appendChild(figure);
    section.appendChild(button);

    discover.appendChild(section);
});

const visitMessage = document.querySelector("#visit-message");
const today = Date.now();
const lastVisit = JSON.parse(localStorage.getItem("lastVisit"));
if (lastVisit == null){
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
}
else{
    let difference = Math.floor((today-lastVisit)/(1000*60*60*24));
    if (difference < 1){
        visitMessage.textContent = "Back so soon! Awesome!";
    }
    else if(difference === 1){
        visitMessage.textContent = "Your last visit was 1 day ago";
    }
    else{
        visitMessage.textContent = `Your last visit was ${difference} days ago`
    }
}
localStorage.setItem("lastVisit", JSON.stringify(today));