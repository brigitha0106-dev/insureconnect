function calculatePremium() {
    const coverage = document.getElementById("coverage").value;
    const years = document.getElementById("years").value;

    if (coverage === "" || years === "") {
        alert("Please enter all values");
        return;
    }

    const premium = (coverage * 0.05) / years;

    document.getElementById("result").innerText =
        "Estimated yearly premium: ₹" + premium.toFixed(2);
}
