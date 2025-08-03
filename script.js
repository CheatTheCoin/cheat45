
async function fetchPrices() {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,pax-gold,ethereum,spdr-s-p-500-etf-trust&vs_currencies=usd&include_24hr_change=true";
  const res = await fetch(url);
  const data = await res.json();

  return {
    bitcoin: { price: data.bitcoin.usd, change: data.bitcoin.usd_24h_change },
    paxg: { price: data["pax-gold"].usd, change: data["pax-gold"].usd_24h_change },
    oil: { price: data.ethereum.usd, change: data.ethereum.usd_24h_change }, // Placeholder
    sp500: { price: data["spdr-s-p-500-etf-trust"].usd, change: data["spdr-s-p-500-etf-trust"].usd_24h_change }
  };
}

function updateElement(id, value) {
  const container = document.getElementById(id);
  if (!value) {
    container.querySelector(".price").textContent = "N/A";
    container.querySelector(".change").textContent = "";
    return;
  }
  container.querySelector(".price").textContent = `$${value.price.toLocaleString()}`;
  const changeEl = container.querySelector(".change");
  changeEl.textContent = `${value.change.toFixed(2)}%`;
  changeEl.style.color = value.change >= 0 ? "#4caf50" : "#f44336";
}

async function updateDashboard() {
  const prices = await fetchPrices();
  updateElement("btc", prices.bitcoin);
  updateElement("paxg", prices.paxg);
  updateElement("oil", prices.oil);
  updateElement("sp500", prices.sp500);
}

updateDashboard();
setInterval(updateDashboard, 300000);
