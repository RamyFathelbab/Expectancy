# Trading Expectancy & Risk Calculator

A professional web-based tool for traders to calculate their trading expectancy and determine optimal position sizes based on risk parameters.

## Features

### 1. Trading Expectancy Calculator
Calculate your expected return per trade based on historical performance.

**What it calculates:**
- Win Rate and Loss Rate
- Expectancy per Trade
- Expected Return over 100 trades
- Risk/Reward Ratio
- Performance analysis and interpretation

**Formula:**
```
Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss)
```

**Inputs required:**
- Total Number of Trades
- Number of Winning Trades
- Average Win Amount ($)
- Average Loss Amount ($)

**Interpretation:**
- **Positive Expectancy**: Your trading system has an edge and will make money over time
- **Negative Expectancy**: Your trading system loses money over time
- **Zero Expectancy**: Your system breaks even (before costs)

### 2. Dynamic Risk Calculator
Calculate optimal position size based on your risk parameters.

**What it calculates:**
- Risk Amount (in dollars)
- Risk Per Share
- Position Size (number of shares)
- Position Value (total investment)
- Percentage of Account Used
- Potential Profit (if target provided)
- Risk/Reward Ratio for the trade

**Inputs required:**
- Account Size ($)
- Risk Per Trade (%)
- Entry Price ($)
- Stop Loss Price ($)
- Target Price ($ - optional)

**Key Concepts:**
- **Risk Per Trade**: How much of your account you're willing to lose (typically 1-2%)
- **Position Size**: Calculated to ensure your risk stays within limits
- **Stop Loss**: The price at which you'll exit to limit losses

## How to Use

### Option 1: Open Locally
1. Download or clone this repository
2. Open `index.html` in any modern web browser
3. No server or installation required!

### Option 2: Deploy to Web
You can host this on any static web hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any web server

## Usage Examples

### Example 1: Expectancy Calculator
You've completed 100 trades with the following results:
- Total Trades: 100
- Winning Trades: 55
- Average Win: $200
- Average Loss: $100

**Results:**
- Win Rate: 55%
- Loss Rate: 45%
- Expectancy: $65 per trade
- Expected Return (100 trades): $6,500

This shows a positive expectancy system.

### Example 2: Risk Calculator
You have a $10,000 account and want to buy a stock:
- Account Size: $10,000
- Risk Per Trade: 2%
- Entry Price: $50
- Stop Loss: $48
- Target Price: $56

**Results:**
- Risk Amount: $200 (2% of $10,000)
- Risk Per Share: $2 (Entry $50 - Stop $48)
- Position Size: 100 shares
- Position Value: $5,000
- Potential Profit: $600
- Risk/Reward: 3:1

## Best Practices

### Risk Management
1. **Risk 1-2% per trade**: Professional traders typically risk 1-2% of their account per trade
2. **Never risk more than you can afford to lose**: Position sizing ensures you stay within your risk tolerance
3. **Aim for positive expectancy**: Your system should have a mathematical edge
4. **Target minimum 2:1 R/R**: Your average wins should be at least twice your average losses

### Trading System Evaluation
- Track at least 30-50 trades before evaluating expectancy
- A win rate of 50%+ with a 2:1 R/R ratio creates strong positive expectancy
- Even a 40% win rate can be profitable with a 3:1 R/R ratio
- Focus on consistency and process, not individual trades

## Technical Details

**Built with:**
- Pure HTML5
- CSS3 with responsive design
- Vanilla JavaScript (no frameworks)
- Works offline
- No data collection or external dependencies

**Browser Support:**
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## File Structure
```
.
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── calculator.js       # Calculator logic and validation
└── README.md          # This file
```

## Tips for Traders

1. **Keep a trading journal**: Track your trades to accurately calculate expectancy
2. **Review regularly**: Recalculate your expectancy every 20-30 trades
3. **Adjust risk**: Lower your risk per trade during losing streaks
4. **Use stop losses**: Always use stops to manage risk
5. **Be consistent**: Apply your risk rules to every trade

## Understanding the Math

### Expectancy Formula Explained
```
If you have:
- 60% win rate
- $150 average win
- $75 average loss

Then:
Expectancy = (0.60 × $150) - (0.40 × $75)
Expectancy = $90 - $30
Expectancy = $60 per trade
```

This means on average, you make $60 per trade.

### Position Sizing Formula
```
Position Size = Risk Amount / Risk Per Share

If you have:
- $10,000 account
- 2% risk = $200
- Entry at $50, Stop at $48 = $2 risk per share

Then:
Position Size = $200 / $2 = 100 shares
```

## License

This is free and open-source software. Use it, modify it, share it.

## Disclaimer

This calculator is for educational purposes only. Trading involves substantial risk of loss. Always do your own research and consider consulting with a qualified financial advisor before making trading decisions.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

---

**Happy Trading! 📈**
