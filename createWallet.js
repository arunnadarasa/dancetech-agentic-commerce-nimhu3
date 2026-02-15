require('dotenv').config();
const fetch = require('node-fetch');

async function createPrivyWallet() {
  const appId = process.env.PRIVY_APP_ID;
  const appSecret = process.env.PRIVY_APP_SECRET;

  if (!appId || !appSecret) {
    console.error('Please set PRIVY_APP_ID and PRIVY_APP_SECRET in your environment');
    process.exit(1);
  }

  try {
    const response = await fetch('https://api.privy.io/v1/wallets', {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + Buffer.from(appId + ':' + appSecret).toString('base64'),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        chain_type: 'ethereum',
        policy: {
          method: 'eth_sendTransaction',
          max_value: '100000000000000000' // 0.1 ETH in wei
        }
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Created wallet with address:', data.address);
  } catch (error) {
    console.error('Error creating wallet:', error.message);
  }
}

createPrivyWallet();