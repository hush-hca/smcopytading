# SignalVault Smart Money Copy Trading

A static prototype for a smart money copy trading dashboard focused on perpetual DEX trader discovery, paper portfolio construction, net exposure calculation, and circuit breaker risk controls.

Open `index.html` in a browser to run the demo.

The interface supports English and Korean. Use the **EN / KO** toggle in the top bar to switch languages.

## Real DEX Data

The dashboard can load live public Hyperliquid data directly from `https://api.hyperliquid.xyz/info`.

Current real-data support:

- Live Hyperliquid mid prices via `allMids`
- Real Hyperliquid HLP vault details via `vaultDetails`
- User-supplied Hyperliquid wallet lookup via `clearinghouseState`
- High-traffic perp DEX watchlist based on current DeFiLlama perp volume leaders

Click **Load Live DEX Data** in the dashboard to add the real HLP vault as a tracked trader source. Enter a Hyperliquid wallet or vault address and click **Track Wallet** to pull public account/vault data.
