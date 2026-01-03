// ==================== TRADE JOURNAL ====================

// Initialize trades from localStorage
let trades = JSON.parse(localStorage.getItem('trades')) || [];

// Load trades on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTrades();
    updateTradeStatistics();

    // Set default date to today
    document.getElementById('tradeDate').valueAsDate = new Date();

    // Add enter key support for expectancy calculator
    const expectancyInputs = ['totalTrades', 'winningTrades', 'avgWin', 'avgLoss'];
    expectancyInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    calculateExpectancy();
                }
            });
        }
    });

    // Add enter key support for risk calculator
    const riskInputs = ['accountSize', 'riskPercent', 'entryPrice', 'stopLoss', 'targetPrice'];
    riskInputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    calculateRisk();
                }
            });
        }
    });
});

function addTrade() {
    const symbol = document.getElementById('tradeSymbol').value.trim().toUpperCase();
    const tradeType = document.getElementById('tradeType').value;
    const entry = parseFloat(document.getElementById('tradeEntry').value);
    const exit = parseFloat(document.getElementById('tradeExit').value);
    const shares = parseFloat(document.getElementById('tradeShares').value);
    const date = document.getElementById('tradeDate').value;
    const notes = document.getElementById('tradeNotes').value.trim();

    // Validate inputs
    if (!symbol) {
        alert('Please enter a symbol/ticker');
        return;
    }
    if (isNaN(entry) || entry <= 0) {
        alert('Please enter a valid entry price');
        return;
    }
    if (isNaN(exit) || exit <= 0) {
        alert('Please enter a valid exit price');
        return;
    }
    if (isNaN(shares) || shares <= 0) {
        alert('Please enter a valid number of shares');
        return;
    }
    if (!date) {
        alert('Please select a trade date');
        return;
    }

    // Calculate P&L based on position type
    // Long: profit when exit > entry
    // Short: profit when entry > exit
    let pnl, pnlPercent;
    if (tradeType === 'long') {
        pnl = (exit - entry) * shares;
        pnlPercent = ((exit - entry) / entry) * 100;
    } else { // short
        pnl = (entry - exit) * shares;
        pnlPercent = ((entry - exit) / entry) * 100;
    }

    // Create trade object
    const trade = {
        id: Date.now(),
        symbol,
        type: tradeType,
        entry,
        exit,
        shares,
        date,
        notes,
        pnl,
        pnlPercent,
        isWin: pnl > 0
    };

    // Add to trades array
    trades.push(trade);

    // Save to localStorage
    saveTrades();

    // Update display
    updateTradeStatistics();
    displayTrades();

    // Clear form
    clearTradeForm();

    // Show success message
    showNotification(`Trade added: ${symbol} - ${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}`);
}

function clearTradeForm() {
    document.getElementById('tradeSymbol').value = '';
    document.getElementById('tradeEntry').value = '';
    document.getElementById('tradeExit').value = '';
    document.getElementById('tradeShares').value = '';
    document.getElementById('tradeNotes').value = '';
    document.getElementById('tradeDate').valueAsDate = new Date();
}

function saveTrades() {
    localStorage.setItem('trades', JSON.stringify(trades));
}

function loadTrades() {
    trades = JSON.parse(localStorage.getItem('trades')) || [];
    displayTrades();
}

function updateTradeStatistics() {
    if (trades.length === 0) {
        document.getElementById('tradeStats').style.display = 'none';
        return;
    }

    const winningTrades = trades.filter(t => t.isWin);
    const losingTrades = trades.filter(t => !t.isWin);

    const totalTrades = trades.length;
    const numWins = winningTrades.length;

    const avgWin = numWins > 0
        ? winningTrades.reduce((sum, t) => sum + t.pnl, 0) / numWins
        : 0;

    const avgLoss = losingTrades.length > 0
        ? Math.abs(losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length)
        : 0;

    // Update statistics display
    document.getElementById('statTotalTrades').textContent = totalTrades;
    document.getElementById('statWinningTrades').textContent = numWins;
    document.getElementById('statAvgWin').textContent = '$' + avgWin.toFixed(2);
    document.getElementById('statAvgLoss').textContent = '$' + avgLoss.toFixed(2);

    // Store for auto-fill
    window.tradeStats = {
        totalTrades,
        winningTrades: numWins,
        avgWin,
        avgLoss
    };

    document.getElementById('tradeStats').style.display = 'block';
}

function autoFillExpectancy() {
    if (!window.tradeStats) return;

    document.getElementById('totalTrades').value = window.tradeStats.totalTrades;
    document.getElementById('winningTrades').value = window.tradeStats.winningTrades;
    document.getElementById('avgWin').value = window.tradeStats.avgWin.toFixed(2);
    document.getElementById('avgLoss').value = window.tradeStats.avgLoss.toFixed(2);

    // Scroll to expectancy calculator
    document.querySelector('.calculator-grid').scrollIntoView({ behavior: 'smooth' });

    // Auto-calculate
    setTimeout(() => {
        calculateExpectancy();
    }, 500);

    showNotification('Expectancy calculator filled with your trade data!');
}

function displayTrades() {
    if (trades.length === 0) {
        document.getElementById('tradeHistory').style.display = 'none';
        return;
    }

    const tradeList = document.getElementById('tradeList');

    // Sort trades by date (newest first)
    const sortedTrades = [...trades].sort((a, b) => new Date(b.date) - new Date(a.date));

    tradeList.innerHTML = sortedTrades.map(trade => `
        <div class="trade-item ${trade.isWin ? 'win' : 'loss'}">
            <div class="trade-header">
                <div class="trade-symbol">
                    ${trade.symbol}
                    <span class="trade-type ${trade.type || 'long'}">${(trade.type || 'long').toUpperCase()}</span>
                </div>
                <div class="trade-pnl ${trade.isWin ? 'positive' : 'negative'}">
                    ${trade.pnl >= 0 ? '+' : ''}$${trade.pnl.toFixed(2)} (${trade.pnlPercent >= 0 ? '+' : ''}${trade.pnlPercent.toFixed(2)}%)
                </div>
                <button class="btn-delete" onclick="deleteTrade(${trade.id})" title="Delete trade">×</button>
            </div>
            <div class="trade-details">
                <span>Entry: $${trade.entry.toFixed(2)}</span>
                <span>Exit: $${trade.exit.toFixed(2)}</span>
                <span>Shares: ${trade.shares}</span>
                <span>Date: ${new Date(trade.date).toLocaleDateString()}</span>
            </div>
            ${trade.notes ? `<div class="trade-notes">${trade.notes}</div>` : ''}
        </div>
    `).join('');

    document.getElementById('tradeHistory').style.display = 'block';
}

function deleteTrade(id) {
    if (!confirm('Are you sure you want to delete this trade?')) {
        return;
    }

    trades = trades.filter(t => t.id !== id);
    saveTrades();
    updateTradeStatistics();
    displayTrades();
    showNotification('Trade deleted');
}

function clearAllTrades() {
    if (trades.length === 0) {
        alert('No trades to clear');
        return;
    }

    if (!confirm(`Are you sure you want to delete all ${trades.length} trade(s)? This cannot be undone.`)) {
        return;
    }

    trades = [];
    saveTrades();
    updateTradeStatistics();
    displayTrades();
    showNotification('All trades cleared');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Hide and remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== EXPECTANCY CALCULATOR ====================

// Trading Expectancy Calculator
function calculateExpectancy() {
    // Get input values
    const totalTrades = parseFloat(document.getElementById('totalTrades').value);
    const winningTrades = parseFloat(document.getElementById('winningTrades').value);
    const avgWin = parseFloat(document.getElementById('avgWin').value);
    const avgLoss = parseFloat(document.getElementById('avgLoss').value);

    // Validate inputs
    if (!validateExpectancyInputs(totalTrades, winningTrades, avgWin, avgLoss)) {
        return;
    }

    // Calculate metrics
    const losingTrades = totalTrades - winningTrades;
    const winRate = (winningTrades / totalTrades);
    const lossRate = (losingTrades / totalTrades);

    // Expectancy Formula: (Win Rate × Average Win) - (Loss Rate × Average Loss)
    const expectancy = (winRate * avgWin) - (lossRate * avgLoss);
    const expectedReturn100 = expectancy * 100;
    const riskRewardRatio = avgWin / avgLoss;

    // Display results
    document.getElementById('winRate').textContent = (winRate * 100).toFixed(2) + '%';
    document.getElementById('lossRate').textContent = (lossRate * 100).toFixed(2) + '%';
    document.getElementById('expectancy').textContent = '$' + expectancy.toFixed(2);
    document.getElementById('expectedReturn').textContent = '$' + expectedReturn100.toFixed(2);
    document.getElementById('riskReward').textContent = riskRewardRatio.toFixed(2) + ':1';

    // Color code the expectancy value
    const expectancyElement = document.getElementById('expectancy');
    if (expectancy > 0) {
        expectancyElement.style.color = '#10b981';
    } else if (expectancy < 0) {
        expectancyElement.style.color = '#ef4444';
    } else {
        expectancyElement.style.color = '#f59e0b';
    }

    // Provide interpretation
    const interpretation = getExpectancyInterpretation(expectancy, winRate, riskRewardRatio);
    document.getElementById('expectancyInterpretation').innerHTML = interpretation;

    // Show results
    document.getElementById('expectancyResults').style.display = 'block';
}

function validateExpectancyInputs(totalTrades, winningTrades, avgWin, avgLoss) {
    if (isNaN(totalTrades) || totalTrades <= 0) {
        alert('Please enter a valid total number of trades (greater than 0)');
        return false;
    }
    if (isNaN(winningTrades) || winningTrades < 0) {
        alert('Please enter a valid number of winning trades');
        return false;
    }
    if (winningTrades > totalTrades) {
        alert('Winning trades cannot exceed total trades');
        return false;
    }
    if (isNaN(avgWin) || avgWin < 0) {
        alert('Please enter a valid average win amount');
        return false;
    }
    if (isNaN(avgLoss) || avgLoss < 0) {
        alert('Please enter a valid average loss amount');
        return false;
    }
    return true;
}

function getExpectancyInterpretation(expectancy, winRate, rrRatio) {
    let interpretation = '<strong>Analysis:</strong><br>';

    if (expectancy > 0) {
        interpretation += `✓ Positive expectancy of $${expectancy.toFixed(2)} per trade. This system has an edge.<br>`;
    } else if (expectancy < 0) {
        interpretation += `✗ Negative expectancy of $${expectancy.toFixed(2)} per trade. This system loses money over time.<br>`;
    } else {
        interpretation += `⚠ Zero expectancy. This system breaks even over time (before costs).<br>`;
    }

    if (winRate > 0.5) {
        interpretation += `✓ Win rate of ${(winRate * 100).toFixed(2)}% is above 50%.<br>`;
    } else {
        interpretation += `⚠ Win rate of ${(winRate * 100).toFixed(2)}% is below 50%.<br>`;
    }

    if (rrRatio >= 2) {
        interpretation += `✓ Strong risk/reward ratio of ${rrRatio.toFixed(2)}:1.<br>`;
    } else if (rrRatio >= 1) {
        interpretation += `⚠ Risk/reward ratio of ${rrRatio.toFixed(2)}:1 is acceptable but could be improved.<br>`;
    } else {
        interpretation += `✗ Risk/reward ratio of ${rrRatio.toFixed(2)}:1 is poor. Average wins should exceed average losses.<br>`;
    }

    return interpretation;
}

// Dynamic Risk Calculator
function calculateRisk() {
    // Get input values
    const accountSize = parseFloat(document.getElementById('accountSize').value);
    const riskPercent = parseFloat(document.getElementById('riskPercent').value);
    const leverage = parseFloat(document.getElementById('leverage').value) || 1;
    const entryPrice = parseFloat(document.getElementById('entryPrice').value);
    const stopLoss = parseFloat(document.getElementById('stopLoss').value);
    const targetPrice = parseFloat(document.getElementById('targetPrice').value);

    // Validate inputs
    if (!validateRiskInputs(accountSize, riskPercent, entryPrice, stopLoss, leverage)) {
        return;
    }

    // Calculate risk metrics
    const riskAmount = accountSize * (riskPercent / 100);
    const riskPerShare = Math.abs(entryPrice - stopLoss);
    const positionSize = Math.floor(riskAmount / riskPerShare);

    // With leverage, you can control a larger position with less capital
    const positionValue = positionSize * entryPrice;
    const marginRequired = positionValue / leverage;
    const accountPercent = (marginRequired / accountSize) * 100;

    // Display results
    document.getElementById('riskAmount').textContent = '$' + riskAmount.toFixed(2);
    document.getElementById('riskPerShare').textContent = '$' + riskPerShare.toFixed(2);
    document.getElementById('positionSize').textContent = positionSize.toLocaleString() + ' shares';
    document.getElementById('positionValue').textContent = '$' + positionValue.toFixed(2);

    // Show margin and leverage info
    if (leverage > 1) {
        document.getElementById('accountPercent').textContent =
            accountPercent.toFixed(2) + '% (margin required with ' + leverage + ':1 leverage)';
    } else {
        document.getElementById('accountPercent').textContent = accountPercent.toFixed(2) + '%';
    }

    // Calculate target metrics if target price provided
    if (!isNaN(targetPrice) && targetPrice > 0) {
        const profitPerShare = Math.abs(targetPrice - entryPrice);
        const potentialProfit = positionSize * profitPerShare;
        const tradeRiskReward = profitPerShare / riskPerShare;

        document.getElementById('potentialProfit').textContent = '$' + potentialProfit.toFixed(2);
        document.getElementById('tradeRiskReward').textContent = tradeRiskReward.toFixed(2) + ':1';
        document.getElementById('targetResults').style.display = 'block';
    } else {
        document.getElementById('targetResults').style.display = 'none';
    }

    // Provide interpretation
    const interpretation = getRiskInterpretation(riskPercent, accountPercent, positionSize, entryPrice, stopLoss, targetPrice);
    document.getElementById('riskInterpretation').innerHTML = interpretation;

    // Show results
    document.getElementById('riskResults').style.display = 'block';
}

function validateRiskInputs(accountSize, riskPercent, entryPrice, stopLoss, leverage) {
    if (isNaN(accountSize) || accountSize <= 0) {
        alert('Please enter a valid account size (greater than 0)');
        return false;
    }
    if (isNaN(riskPercent) || riskPercent <= 0 || riskPercent > 100) {
        alert('Please enter a valid risk percentage (between 0 and 100)');
        return false;
    }
    if (isNaN(leverage) || leverage < 1) {
        alert('Please enter a valid leverage (1 or greater)');
        return false;
    }
    if (isNaN(entryPrice) || entryPrice <= 0) {
        alert('Please enter a valid entry price (greater than 0)');
        return false;
    }
    if (isNaN(stopLoss) || stopLoss <= 0) {
        alert('Please enter a valid stop loss price (greater than 0)');
        return false;
    }
    if (entryPrice === stopLoss) {
        alert('Entry price and stop loss cannot be the same');
        return false;
    }
    return true;
}

function getRiskInterpretation(riskPercent, accountPercent, positionSize, entryPrice, stopLoss, targetPrice) {
    let interpretation = '<strong>Position Guidelines:</strong><br>';

    // Risk percentage check
    if (riskPercent <= 1) {
        interpretation += `✓ Conservative risk at ${riskPercent}% per trade.<br>`;
    } else if (riskPercent <= 2) {
        interpretation += `✓ Moderate risk at ${riskPercent}% per trade.<br>`;
    } else if (riskPercent <= 5) {
        interpretation += `⚠ Aggressive risk at ${riskPercent}% per trade. Consider reducing.<br>`;
    } else {
        interpretation += `✗ Very high risk at ${riskPercent}% per trade. Strongly consider reducing to 1-2%.<br>`;
    }

    // Account exposure check
    if (accountPercent > 50) {
        interpretation += `⚠ Position uses ${accountPercent.toFixed(2)}% of account. High concentration risk.<br>`;
    } else if (accountPercent > 25) {
        interpretation += `⚠ Position uses ${accountPercent.toFixed(2)}% of account. Consider diversification.<br>`;
    }

    // Position size check
    if (positionSize === 0) {
        interpretation += `✗ Position size too small. Consider higher risk amount or different entry/stop.<br>`;
    }

    // Direction check
    const isLong = stopLoss < entryPrice;
    interpretation += `→ Trade direction: ${isLong ? 'LONG' : 'SHORT'}<br>`;

    // Target validation
    if (!isNaN(targetPrice) && targetPrice > 0) {
        if (isLong && targetPrice <= entryPrice) {
            interpretation += `✗ Target price should be above entry price for long positions.<br>`;
        } else if (!isLong && targetPrice >= entryPrice) {
            interpretation += `✗ Target price should be below entry price for short positions.<br>`;
        }
    }

    return interpretation;
}

