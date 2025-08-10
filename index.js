function checkEligibility() {
    const age = parseInt(document.getElementById("ageInput").value);
    const resultDiv = document.getElementById("result");

    if (isNaN(age)) {
        resultDiv.innerHTML = `<div class="alert alert-warning">⚠️ Please enter a valid number.</div>`;
        return;
    }

    const message = age >= 18
        ? `<div class="alert alert-eligible">You are eligible to vote!</div>`
        : `<div class="alert alert-not-eligible">You are not eligible to vote yet.</div>`;

    resultDiv.innerHTML = message;
}

