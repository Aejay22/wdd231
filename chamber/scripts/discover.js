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


    let image = document.createElement("img");
    image.src = place.photoUrl;
    image.alt = place.name;
    image.classList.add("image-interesting");



    section.appendChild(address);
    section.appendChild(description);
    section.appendChild(name);
    section.appendChild(image);
    section.appendChild(button);

    discover.appendChild(section);
});