

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


const links = document.querySelectorAll(".navbar a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const people = document.getElementById("people").value;

    if (name === "" || email === "" || date === "" || people === "") {
        formMessage.textContent = "Veuillez remplir tous les champs.";
        formMessage.style.color = "red";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent = "Veuillez saisir un email valide.";
        formMessage.style.color = "red";
        return;
    }

    if (Number(people) < 1) {
        formMessage.textContent = "Le nombre de personnes doit être supérieur à zéro.";
        formMessage.style.color = "red";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        formMessage.textContent = "Veuillez choisir une date future.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent =
        "Votre demande de réservation a été validée !";
    formMessage.style.color = "green";

    reservationForm.reset();
});
