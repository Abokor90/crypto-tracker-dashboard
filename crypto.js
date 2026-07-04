const cryptoCoins = [{
  name: 'Bitcoin',
  balance: 1,
  isUp: true 
}, {
  name: 'XRP',
  balance: 2,
  isUp: true
}, {
  name: 'DOGE',
  balance: 1,
  isUp: false
}, {
  name: 'ETH',
  balance: 1,
  isUp: true
}];

function renderCrypto() {
  let cryptoCoinsHtml = '';

  cryptoCoins.forEach((coin, index) => {
    let trendClass;

    if (coin.isUp === true) {
      trendClass = 'trend-up'
    } else {
      trendClass = 'trend-down'
    }

    cryptoCoinsHtml += `
    <div class="crypto-coins js-coins">
      <h3>Name: ${coin.name}</h3>
      <p>Balance: ${coin.balance}</p>
      <p class="trend-badge ${trendClass}">
        ${coin.isUp ? 'UP' : 'DOWN'}
      </p>

      <button class="js-market-btn" data-index="${index}">Simulate Market</button>
    </div>
  `;
  });

  document.querySelector('.crypto-grid').innerHTML = cryptoCoinsHtml;

  setUpMarketButtons();
}

function setUpMarketButtons() {
  const button = document.querySelectorAll('.js-market-btn');

  button.forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);

      if (cryptoCoins[index].isUp === true) {
        cryptoCoins[index].isUp = false
      } else {
        cryptoCoins[index].isUp = true
      }

      renderCrypto()
    })
  })
}

renderCrypto();