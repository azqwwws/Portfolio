const themeBtn = document.getElementById("themeBtn");

console.log(themeBtn);

//завантаження збереженої теми
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
document.body.classList.add("dark");
themeBtn.textContent = "☀️";
} else {
themeBtn.textContent = "🌙";
}

//перемикання теми
themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    themeBtn.textContent = "☀️";
} else {
    localStorage.setItem("theme", "light");
    themeBtn.textContent = "🌙";
}
});
