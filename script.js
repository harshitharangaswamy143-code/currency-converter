// 10 currencies with flags
const currencies = [
  { code: "USD", name: "US Dollar", flag: "https://flagcdn.com/us.svg" },
  { code: "INR", name: "Indian Rupee", flag: "https://flagcdn.com/in.svg" },
  { code: "EUR", name: "Euro", flag: "https://flagcdn.com/eu.svg" },
  { code: "GBP", name: "British Pound", flag: "https://flagcdn.com/gb.svg" },
  { code: "JPY", name: "Japanese Yen", flag: "https://flagcdn.com/jp.svg" },
  { code: "AUD", name: "Australian Dollar", flag: "https://flagcdn.com/au.svg" },
  { code: "CAD", name: "Canadian Dollar", flag: "https://flagcdn.com/ca.svg" },
  { code: "CNY", name: "Chinese Yuan", flag: "https://flagcdn.com/cn.svg" },
  { code: "SGD", name: "Singapore Dollar", flag: "https://flagcdn.com/sg.svg" },
  { code: "CHF", name: "Swiss Franc", flag: "https://flagcdn.com/ch.svg" }
];

// Populate dropdowns
function loadCurrencies() {
  let fromSel = document.getElementById("fromCurrency");
  let toSel = document.getElementById("toCurrency");

  currencies.forEach(c => {
    let opt1 = document.createElement("option");
    opt1.value = c.code;
    opt1.innerText = `${c.code} — ${c.name}`;
    fromSel.appendChild(opt1);

    let opt2 = document.createElement("option");
    opt2.value = c.code;
    opt2.innerText = `${c.code} — ${c.name}`;
    toSel.appendChild(opt2);
  });

  fromSel.value = "USD";
  toSel.value = "INR";
}

// Fake conversion function
function getRate(from, to) {
  const mockRates = {
    "USD": { "INR": 83, "EUR": 0.92, "GBP": 0.79, "JPY": 150, "AUD":1.52 },
    "INR": { "USD": 1/83, "EUR": 0.011, "GBP": 0.0095, "JPY": 1.8, "AUD":0.018 },
    "EUR": { "USD": 1.08, "INR": 90, "GBP": 0.86, "JPY": 163, "AUD":1.65 },
    "GBP": { "USD": 1.27, "INR": 105, "EUR": 1.16, "JPY": 189, "AUD":1.92 }
  };
  if (mockRates[from] && mockRates[from][to]) return mockRates[from][to];
  return 1;
}

// Convert
function convertCurrency() {
  let amount = parseFloat(document.getElementById("amount").value);
  let from = document.getElementById("fromCurrency").value;
  let to = document.getElementById("toCurrency").value;

  if (isNaN(amount)) {
    alert("Please enter valid amount!");
    return;
  }

  let rate = getRate(from, to);
  let result = (amount * rate).toFixed(2);

  let fromCur = currencies.find(c => c.code === from);
  let toCur = currencies.find(c => c.code === to);

  document.getElementById("resultDiv").innerHTML = `
    <div class='flag-box'><img src="${fromCur.flag}" alt="${from}"></div>
    ${amount} ${from} →
    <div class='flag-box'><img src="${toCur.flag}" alt="${to}"></div>
    ${result} ${to}
  `;
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadCurrencies();
  document.getElementById("convertBtn").addEventListener("click", convertCurrency);
});
