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
    const entryPrice = parseFloat(document.getElementById('entryPrice').value);
    const stopLoss = parseFloat(document.getElementById('stopLoss').value);
    const targetPrice = parseFloat(document.getElementById('targetPrice').value);

    // Validate inputs
    if (!validateRiskInputs(accountSize, riskPercent, entryPrice, stopLoss)) {
        return;
    }

    // Calculate risk metrics
    const riskAmount = accountSize * (riskPercent / 100);
    const riskPerShare = Math.abs(entryPrice - stopLoss);
    const positionSize = Math.floor(riskAmount / riskPerShare);
    const positionValue = positionSize * entryPrice;
    const accountPercent = (positionValue / accountSize) * 100;

    // Display results
    document.getElementById('riskAmount').textContent = '$' + riskAmount.toFixed(2);
    document.getElementById('riskPerShare').textContent = '$' + riskPerShare.toFixed(2);
    document.getElementById('positionSize').textContent = positionSize.toLocaleString() + ' shares';
    document.getElementById('positionValue').textContent = '$' + positionValue.toFixed(2);
    document.getElementById('accountPercent').textContent = accountPercent.toFixed(2) + '%';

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

function validateRiskInputs(accountSize, riskPercent, entryPrice, stopLoss) {
    if (isNaN(accountSize) || accountSize <= 0) {
        alert('Please enter a valid account size (greater than 0)');
        return false;
    }
    if (isNaN(riskPercent) || riskPercent <= 0 || riskPercent > 100) {
        alert('Please enter a valid risk percentage (between 0 and 100)');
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

// Add enter key support
document.addEventListener('DOMContentLoaded', function() {
    const expectancyInputs = ['totalTrades', 'winningTrades', 'avgWin', 'avgLoss'];
    expectancyInputs.forEach(id => {
        document.getElementById(id).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateExpectancy();
            }
        });
    });

    const riskInputs = ['accountSize', 'riskPercent', 'entryPrice', 'stopLoss', 'targetPrice'];
    riskInputs.forEach(id => {
        document.getElementById(id).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateRisk();
            }
        });
    });
});
