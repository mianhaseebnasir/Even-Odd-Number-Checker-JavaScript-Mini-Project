const form = document.getElementById("numberForm");
const input = document.getElementById("numberInput");
const resultBox = document.getElementById("resultBox");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const number = Number(input.value);

    if (number % 2 === 0) {
        resultBox.innerHTML = `✅ ${number} is an EVEN number`;
        resultBox.className = "even";
    } else {
        resultBox.innerHTML = `❌ ${number} is an ODD number`;
        resultBox.className = "odd";
    }

    input.value = "";
});
