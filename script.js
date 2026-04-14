// DOM items
const nameElements = document.querySelectorAll(".nameUi");
const ageElement = document.getElementById("age");

let userName;
let age;

// funcions

function handle() {
  userName = prompt("Name: ");
  age = prompt("Age: ");

  nameElements.forEach( (element) => {
    element.innerText = userName;
  })
  ageElement.innerText = age;
}

handle();