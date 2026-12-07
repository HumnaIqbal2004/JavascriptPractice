window.alert("You must be 18+ to enter the site. Please enter you age:");
let age;

document.getElementById("submit").onclick = function () {
    age = Number(document.getElementById("agecheck").value)

    if (age >= 18) {
        document.getElementById("body").textContent = "Pornhub"
    } 

    else if (age == 17) {
        document.getElementById("body").textContent = "come back next year"
    }

    else {
        document.getElementById("body").textContent = "Too young"
    }
};
