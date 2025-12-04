async function loadCurrencies() {
  const res = await fetch("https://api.frankfurter.app/currencies");
  const data = await res.json();

  const fromSel = document.getElementById("from");
  const toSel = document.getElementById("to");

  Object.keys(data).forEach((currency) => {
    fromSel.innerHTML += `<option value="${currency}">${currency}</option>`;
    toSel.innerHTML += `<option value="${currency}">${currency}</option>`;
  });

  fromSel.value = "USD";
  toSel.value = "EUR";
}

async function convert() {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  if (!amount) return;

  const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`);
  const data = await res.json();

  document.getElementById("result").textContent = `${amount} ${from} = ${data.rates[to]} ${to}`;
}

document.getElementById("convertBtn").addEventListener("click", convert);
loadCurrencies();
