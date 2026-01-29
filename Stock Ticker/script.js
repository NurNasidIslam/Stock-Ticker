import { getStockData } from './fakeAPI.js';

// 1. Define lastPrice out here at the top level
let lastPrice = 0; 

function renderStockTicker(stockData) {
    const stockDisplayName = document.getElementById('name');
    const stockDisplaySymbol = document.getElementById('symbol');
    const stockDisplayPrice = document.getElementById('price');
    const stockDisplayPriceIcon = document.getElementById('price-icon');
    const stockDisplayTime = document.getElementById('time');

    const currentPrice = parseFloat(stockData.price);

    // 2. Now lastPrice is accessible here
    if (currentPrice > lastPrice) {
        stockDisplayPriceIcon.innerHTML = `<img src="images/green.png">`;
        stockDisplayPrice.parentElement.parentElement.className = 'green';
    } else if (currentPrice < lastPrice) {
        stockDisplayPriceIcon.innerHTML = `<img src="images/red.png">`;
        stockDisplayPrice.parentElement.parentElement.className = 'red';
    } else {
        stockDisplayPriceIcon.innerHTML = `<img src="images/grey.png">`;
        stockDisplayPrice.parentElement.parentElement.className = 'grey';
    }

    // 3. Update lastPrice for the next interval
    lastPrice = currentPrice;

    stockDisplayName.innerText = stockData.name;
    stockDisplaySymbol.innerText = stockData.sym;
    stockDisplayPrice.innerText = stockData.price;
    stockDisplayTime.innerText = stockData.time;
}

// 4. Kick off the interval
setInterval(() => {
    renderStockTicker(getStockData());
}, 2000);