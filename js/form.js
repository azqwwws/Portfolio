document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    nameInput.value = localStorage.getItem("name") || "";
    emailInput.value = localStorage.getItem("email") || "";
    messageInput.value = localStorage.getItem("message") || "";

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    //форми
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (name.length < 2) {
            alert("Ім'я має містити мінімум 2 символи");
            return;
        }
        if (!isValidEmail(email)) {
            alert("Введіть коректний email");
            return;
        }
        if (message.length < 10) {
            alert("Повідомлення має містити мінімум 10 символів");
            return;
        }
        
        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("message", message);

        alert("Повідомлення надіслано");

        form.reset();
    });

});