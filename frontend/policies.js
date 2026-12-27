const API = "http://localhost:4321";
const token = localStorage.getItem("token");

let policies = [];

// ── FETCH FROM BACKEND ─────────────────────────────────
fetch(`${API}/v1/policies`, {
  headers: { "token": token }
})
.then(res => res.json())
.then(data => {
  policies = data;
  showPolicies(policies);
})
.catch(() => {
  document.getElementById("policyTable").innerHTML =
    "<tr><td colspan='7' style='text-align:center'>Could not load policies. Make sure backend is running.</td></tr>";
});

// ── SHOW POLICIES ──────────────────────────────────────
function showPolicies(list) {
  const table = document.getElementById("policyTable");
  table.innerHTML = "";

  if (list.length === 0) {
    table.innerHTML = "<tr><td colspan='7' style='text-align:center'>No policies found</td></tr>";
    return;
  }

  for (let i = 0; i < list.length; i++) {
    table.innerHTML +=
      "<tr>" +
      "<td>" + list[i].policyName + "</td>" +
      "<td>" + list[i].type + "</td>" +
      "<td>₹" + list[i].premium + "</td>" +
      "<td>₹" + list[i].coverageDetails.amount + "</td>" +
      "<td>" + list[i].coverageDetails.tenureYears + "</td>" +
      "<td>" + (list[i].coverageDetails.bonus ? "✅" : "❌") + "</td>" +
      "<td>" + list[i].benefits.join(", ") + "</td>" +
      "</tr>";
  }
}

// ── SEARCH (fixed - was not reading input value) ───────
function searchPolicy() {
  const keyword = document.getElementById("searchInput").value;
  const result = policies.filter(p =>
    p.policyName.toLowerCase().includes(keyword.toLowerCase())
  );
  showPolicies(result);
}

// ── TYPE FILTER ────────────────────────────────────────
document.getElementById("typeFilter").addEventListener("change", function () {
  const selectedType = this.value;
  showPolicies(selectedType === "" ? policies : policies.filter(p => p.type === selectedType));
});

// ── BONUS FILTER ───────────────────────────────────────
function filterBonus() {
  showPolicies(policies.filter(p => p.coverageDetails.bonus === true));
}

// ── SORT BY PREMIUM ────────────────────────────────────
function sortByPremium() {
  const sorted = [...policies].sort((a, b) => a.premium - b.premium);
  showPolicies(sorted);
}

// ── TOTAL PREMIUM ──────────────────────────────────────
function totalPremium() {
  const total = policies.reduce((sum, p) => sum + p.premium, 0);
  alert("Total Premium of All Policies: ₹" + total);
}

// ── HIGHEST COVERAGE ───────────────────────────────────
function highestCoverage() {
  const max = policies.reduce((prev, curr) =>
    curr.coverageDetails.amount > prev.coverageDetails.amount ? curr : prev
  );
  alert("Highest Coverage Policy: " + max.policyName);
}