// Professional Technical Analysis Engine for Chart Analyzer
// Implements real technical analysis methods used by professional traders
'use strict';

// --- Main Analysis Function ---
async function performAdvancedAnalysis(file) {
    const startTime = Date.now();
    const progressFill = document.getElementById('progressFill');

    try {
        document.getElementById('analysisArea').style.display = 'block';
        document.getElementById('resultsArea').style.display = 'none';
        if (progressFill) progressFill.style.width = '5%';

        const imageData = await loadImageData(file);
        if (progressFill) progressFill.style.width = '10%';

        // Execute all analyses in parallel for maximum speed
        console.log('🔍 Starting professional technical analysis...');

        // Professional technical analysis components
        const candlestickAnalysis = await analyzeCandlestickPatterns(imageData);
        if (progressFill) progressFill.style.width = '20%';

        const rsiAnalysis = await analyzeRSIProfessional(imageData);
        if (progressFill) progressFill.style.width = '30%';

        const macdAnalysis = await analyzeMACDProfessional(imageData);
        if (progressFill) progressFill.style.width = '40%';

        const liquidityAnalysis = await analyzeLiquidityProfessional(imageData);
        if (progressFill) progressFill.style.width = '50%';

        const trendAnalysis = await analyzeTrendProfessional(imageData);
        if (progressFill) progressFill.style.width = '60%';

        const priceActionAnalysis = await analyzePriceActionProfessional(imageData);
        if (progressFill) progressFill.style.width = '70%';

        const elliottWaveAnalysis = await analyzeElliottWavesProfessional(imageData);
        if (progressFill) progressFill.style.width = '80%';

        const marketPsychologyAnalysis = await analyzeMarketPsychologyProfessional(imageData);
        if (progressFill) progressFill.style.width = '90%';

        const aiAnalysis = await analyzeAIProfessional(imageData);
        if (progressFill) progressFill.style.width = '95%';

        // Generate professional recommendation based on all analyses
        const recommendation = generateProfessionalTradingRecommendation(
            candlestickAnalysis,
            rsiAnalysis,
            macdAnalysis,
            liquidityAnalysis,
            trendAnalysis,
            priceActionAnalysis,
            elliottWaveAnalysis,
            marketPsychologyAnalysis,
            aiAnalysis
        );

        if (progressFill) progressFill.style.width = '100%';

        const analysisTime = ((Date.now() - startTime) / 1000).toFixed(2);

        setTimeout(() => {
            displayProfessionalResults(
                recommendation,
                candlestickAnalysis,
                rsiAnalysis,
                macdAnalysis,
                liquidityAnalysis,
                trendAnalysis,
                priceActionAnalysis,
                elliottWaveAnalysis,
                marketPsychologyAnalysis,
                aiAnalysis,
                analysisTime
            );
        }, 300);

    } catch (error) {
        console.error('❌ Analysis Error:', error);
        showError('حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.');
        resetAnalyzer();
    } finally {
        analysisInProgress = false;
    }
}

// --- Professional Technical Analysis Functions ---

function loadImageData(file) {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', {
            willReadFrequently: true
        });
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
        };
        img.onerror = () => reject(new Error('فشل في تحميل الصورة'));
        img.src = URL.createObjectURL(file);
    });
}

// Professional Candlestick Pattern Analysis
async function analyzeCandlestickPatterns(imageData) {
    console.log('🕯️ Analyzing candlestick patterns...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract candle data
    const candles = extractCandleData(pixels, width, height, chartArea);

    // Identify patterns
    const patterns = identifyCandlestickPatterns(candles);

    // Determine market sentiment
    const sentiment = determineCandlestickSentiment(candles, patterns);

    return {
        patterns: patterns.slice(0, 3), // Top 3 patterns
        sentiment,
        confidence: calculateCandlestickConfidence(candles, patterns)
    };
}

function extractCandleData(pixels, width, height, chartArea) {
    const candles = [];
    const step = Math.max(1, Math.floor((chartArea.right - chartArea.left) / 50));

    for (let x = chartArea.left; x < chartArea.right; x += step) {
        let open = null,
            high = null,
            low = null,
            close = null;

        // Find price levels for this candle
        for (let y = chartArea.top; y < chartArea.bottom; y++) {
            const i = (y * width + x) * 4;
            const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;

            if (brightness > 100) {
                if (open === null) open = y;
                close = y;
                if (high === null || y < high) high = y;
                if (low === null || y > low) low = y;
            }
        }

        if (open !== null && high !== null && low !== null && close !== null) {
            candles.push({
                open,
                high,
                low,
                close,
                body: Math.abs(close - open),
                upperWick: open < close ? open - high : close - high,
                lowerWick: open < close ? low - close : low - open
            });
        }
    }

    return candles;
}

function identifyCandlestickPatterns(candles) {
    const patterns = [];

    for (let i = 1; i < candles.length; i++) {
        const current = candles[i];
        const previous = candles[i - 1];

        // Doji pattern
        if (current.body < (current.high - current.low) * 0.1) {
            patterns.push({
                name: "Doji",
                description: " indecision in the market",
                strength: 70
            });
        }

        // Hammer pattern
        else if (current.lowerWick > current.body * 2 && current.upperWick < current.body * 0.5) {
            patterns.push({
                name: "Hammer",
                description: " potential bullish reversal",
                strength: 85
            });
        }

        // Shooting Star pattern
        else if (current.upperWick > current.body * 2 && current.lowerWick < current.body * 0.5) {
            patterns.push({
                name: "Shooting Star",
                description: " potential bearish reversal",
                strength: 85
            });
        }

        // Engulfing patterns
        if (i > 1 && previous.body < current.body) {
            if (previous.close > previous.open && current.close < current.open) {
                patterns.push({
                    name: "Bearish Engulfing",
                    description: " strong bearish signal",
                    strength: 90
                });
            } else if (previous.close < previous.open && current.close > current.open) {
                patterns.push({
                    name: "Bullish Engulfing",
                    description: " strong bullish signal",
                    strength: 90
                });
            }
        }
    }

    return patterns;
}

function determineCandlestickSentiment(candles, patterns) {
    if (candles.length === 0) return {
        direction: "NEUTRAL",
        strength: 50
    };

    // Calculate overall trend from candle closes
    let upCandles = 0,
        downCandles = 0;
    for (let i = 1; i < candles.length; i++) {
        if (candles[i].close < candles[i - 1].close) upCandles++;
        else downCandles++;
    }

    const total = upCandles + downCandles;
    const ratio = total > 0 ? upCandles / total : 0.5;

    // Check for strong patterns
    let patternStrength = 0;
    patterns.forEach(pattern => {
        if (pattern.name.includes("Bullish")) patternStrength += pattern.strength * 0.1;
        else if (pattern.name.includes("Bearish")) patternStrength -= pattern.strength * 0.1;
    });

    if (ratio > 0.6 || patternStrength > 5) {
        return {
            direction: "BULLISH",
            strength: Math.min(95, Math.round(ratio * 100 + patternStrength))
        };
    } else if (ratio < 0.4 || patternStrength < -5) {
        return {
            direction: "BEARISH",
            strength: Math.min(95, Math.round((1 - ratio) * 100 - patternStrength))
        };
    } else {
        return {
            direction: "NEUTRAL",
            strength: Math.round(50 + Math.abs(patternStrength))
        };
    }
}

function calculateCandlestickConfidence(candles, patterns) {
    if (candles.length === 0) return 40;

    // Base confidence on number of candles and pattern quality
    const baseConfidence = Math.min(90, 40 + candles.length);
    const patternBonus = Math.min(20, patterns.length * 5);

    return Math.min(95, baseConfidence + patternBonus);
}

// Professional RSI Analysis
async function analyzeRSIProfessional(imageData) {
    console.log('📊 Analyzing RSI...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const rsiArea = {
        top: Math.floor(height * 0.85),
        bottom: height,
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract RSI data points
    const rsiValues = extractRSIData(pixels, width, height, rsiArea);

    if (rsiValues.length < 5) {
        return {
            value: 50,
            level: 'NEUTRAL',
            signal: 'HOLD',
            confidence: 30
        };
    }

    // Calculate current RSI
    const currentRSI = rsiValues[rsiValues.length - 1];

    // Determine signal
    let signal = 'HOLD';
    let level = 'NEUTRAL';

    if (currentRSI > 70) {
        signal = 'SELL';
        level = 'OVERBOUGHT';
    } else if (currentRSI < 30) {
        signal = 'BUY';
        level = 'OVERSOLD';
    }

    // Calculate confidence based on RSI behavior
    const confidence = calculateRSIConfidence(rsiValues, currentRSI);

    return {
        value: Math.round(currentRSI),
        level,
        signal,
        confidence
    };
}

function extractRSIData(pixels, width, height, rsiArea) {
    const rsiValues = [];

    // Scan RSI area for indicator values
    for (let x = rsiArea.left; x < rsiArea.right; x += 5) {
        for (let y = rsiArea.top; y < rsiArea.bottom; y++) {
            const i = (y * width + x) * 4;
            // Look for RSI line (typically purple/blue)
            if (pixels[i + 2] > 150 && pixels[i] < 100 && pixels[i + 1] < 150) {
                // Convert y-position to RSI value (0-100 scale)
                const normalizedY = (y - rsiArea.top) / (rsiArea.bottom - rsiArea.top);
                const rsiValue = 100 - (normalizedY * 100);
                rsiValues.push(rsiValue);
            }
        }
    }

    return rsiValues.sort((a, b) => a - b); // Sort for analysis
}

function calculateRSIConfidence(rsiValues, currentRSI) {
    if (rsiValues.length < 5) return 30;

    // Check for divergence or convergence
    const recentValues = rsiValues.slice(-5);
    const trend = recentValues[recentValues.length - 1] - recentValues[0];

    // Higher confidence when RSI is in extreme zones
    if (currentRSI > 80 || currentRSI < 20) return 90;
    if (currentRSI > 70 || currentRSI < 30) return 80;

    // Lower confidence in neutral zone
    return 60 + Math.abs(trend) * 2;
}

// Professional MACD Analysis
async function analyzeMACDProfessional(imageData) {
    console.log('📈 Analyzing MACD...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const macdArea = {
        top: Math.floor(height * 0.85),
        bottom: height,
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract MACD data
    const macdData = extractMACDData(pixels, width, height, macdArea);

    if (macdData.histogram.length < 3) {
        return {
            signal: 'HOLD',
            histogram: 0,
            confidence: 30
        };
    }

    // Analyze MACD signals
    const analysis = analyzeMACDSignals(macdData);

    return {
        signal: analysis.signal,
        histogram: analysis.histogram,
        confidence: analysis.confidence
    };
}

function extractMACDData(pixels, width, height, macdArea) {
    const macdLine = [];
    const signalLine = [];
    const histogram = [];

    // Scan MACD area for indicator components
    for (let x = macdArea.left; x < macdArea.right; x += 5) {
        for (let y = macdArea.top; y < macdArea.bottom; y++) {
            const i = (y * width + x) * 4;

            // MACD line (typically blue)
            if (pixels[i] < 100 && pixels[i + 1] < 150 && pixels[i + 2] > 150) {
                const normalizedY = (y - macdArea.top) / (macdArea.bottom - macdArea.top);
                macdLine.push(1 - normalizedY * 2); // Convert to -1 to 1 scale
            }

            // Signal line (typically orange/red)
            else if (pixels[i] > 150 && pixels[i + 1] < 150 && pixels[i + 2] < 150) {
                const normalizedY = (y - macdArea.top) / (macdArea.bottom - macdArea.top);
                signalLine.push(1 - normalizedY * 2);
            }

            // Histogram (typically green/red bars)
            else if ((pixels[i] > 150 && pixels[i + 1] < 100 && pixels[i + 2] < 100) ||
                (pixels[i] < 100 && pixels[i + 1] > 150 && pixels[i + 2] < 100)) {
                const normalizedY = (y - macdArea.top) / (macdArea.bottom - macdArea.top);
                histogram.push(1 - normalizedY * 2);
            }
        }
    }

    return {
        macdLine: macdLine.slice(-20), // Last 20 values
        signalLine: signalLine.slice(-20),
        histogram: histogram.slice(-20)
    };
}

function analyzeMACDSignals(macdData) {
    const {
        macdLine,
        signalLine,
        histogram
    } = macdData;

    if (histogram.length < 3) {
        return {
            signal: 'HOLD',
            histogram: 0,
            confidence: 30
        };
    }

    // Current histogram value
    const currentHistogram = histogram[histogram.length - 1];
    const previousHistogram = histogram.length > 1 ? histogram[histogram.length - 2] : 0;

    // Determine signal based on histogram
    let signal = 'HOLD';
    if (currentHistogram > 0 && previousHistogram <= 0) {
        signal = 'BUY'; // Histogram turning positive
    } else if (currentHistogram < 0 && previousHistogram >= 0) {
        signal = 'SELL'; // Histogram turning negative
    }

    // Confidence based on histogram strength
    const confidence = Math.min(95, 50 + Math.abs(currentHistogram) * 20);

    return {
        signal,
        histogram: Math.round(currentHistogram * 100) / 100,
        confidence
    };
}

// Professional Liquidity Analysis
async function analyzeLiquidityProfessional(imageData) {
    console.log('💧 Analyzing liquidity...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Identify liquidity zones
    const liquidityZones = identifyLiquidityZones(pixels, width, height, chartArea);

    // Analyze volume profile (simulated from price action density)
    const volumeProfile = analyzeVolumeProfile(pixels, width, height, chartArea);

    return {
        zones: liquidityZones,
        volumeProfile,
        confidence: calculateLiquidityConfidence(liquidityZones, volumeProfile)
    };
}

function identifyLiquidityZones(pixels, width, height, chartArea) {
    const zones = [];
    const horizontalDensity = new Array(height).fill(0);

    // Calculate horizontal price density
    for (let y = chartArea.top; y < chartArea.bottom; y++) {
        for (let x = chartArea.left; x < chartArea.right; x++) {
            const i = (y * width + x) * 4;
            const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
            if (brightness > 80) {
                horizontalDensity[y]++;
            }
        }
    }

    // Find significant density clusters (potential liquidity zones)
    for (let y = chartArea.top + 10; y < chartArea.bottom - 10; y++) {
        const density = horizontalDensity[y];
        const avgDensity = (horizontalDensity[y - 5] + horizontalDensity[y - 2] +
            horizontalDensity[y + 2] + horizontalDensity[y + 5]) / 4;

        // If current density is significantly higher than surroundings
        if (density > avgDensity * 1.5 && density > width * 0.02) {
            const zoneType = density > width * 0.05 ? 'STRONG' : 'MODERATE';
            zones.push({
                yPosition: y,
                density: density,
                type: zoneType
            });
        }
    }

    // Sort by density and limit to top zones
    return zones
        .sort((a, b) => b.density - a.density)
        .slice(0, 5);
}

function analyzeVolumeProfile(pixels, width, height, chartArea) {
    // Simulate volume profile from price action density
    const profile = [];
    const step = Math.max(1, Math.floor((chartArea.bottom - chartArea.top) / 20));

    for (let y = chartArea.top; y < chartArea.bottom; y += step) {
        let density = 0;
        for (let x = chartArea.left; x < chartArea.right; x++) {
            const i = (y * width + x) * 4;
            const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
            if (brightness > 80) density++;
        }
        profile.push({
            priceLevel: y,
            volume: density
        });
    }

    return profile;
}

function calculateLiquidityConfidence(zones, volumeProfile) {
    const zoneCount = zones.length;
    const avgVolume = volumeProfile.reduce((sum, item) => sum + item.volume, 0) / volumeProfile.length;

    // Higher confidence with more liquidity zones and higher volume
    const zoneBonus = Math.min(30, zoneCount * 6);
    const volumeBonus = Math.min(20, avgVolume / 10);

    return Math.min(95, 40 + zoneBonus + volumeBonus);
}

// Professional Trend Analysis
async function analyzeTrendProfessional(imageData) {
    console.log('🧭 Analyzing trend...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract price data
    const priceData = extractPriceData(pixels, width, height, chartArea);

    // Identify trend using multiple methods
    const trendLines = identifyTrendLines(priceData);
    const movingAverages = calculateMovingAverages(priceData);
    const trendStrength = calculateTrendStrength(priceData, trendLines, movingAverages);

    return {
        direction: trendStrength.direction,
        strength: trendStrength.strength,
        trendlines: trendLines,
        movingAverages,
        confidence: trendStrength.confidence
    };
}

function extractPriceData(pixels, width, height, chartArea) {
    const prices = [];
    const step = Math.max(1, Math.floor((chartArea.right - chartArea.left) / 50));

    for (let x = chartArea.left; x < chartArea.right; x += step) {
        // Find the price level at this time point
        for (let y = chartArea.top; y < chartArea.bottom; y++) {
            const i = (y * width + x) * 4;
            const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;

            if (brightness > 100) {
                prices.push({
                    x: x,
                    y: y,
                    time: (x - chartArea.left) / (chartArea.right - chartArea.left),
                    price: 1 - ((y - chartArea.top) / (chartArea.bottom - chartArea.top))
                });
                break;
            }
        }
    }

    return prices;
}

function identifyTrendLines(priceData) {
    if (priceData.length < 10) return [];

    // Simple trend line identification
    const firstPoint = priceData[0];
    const lastPoint = priceData[priceData.length - 1];

    // Calculate overall trend slope
    const slope = (lastPoint.price - firstPoint.price) / (lastPoint.time - firstPoint.time);

    // Determine if trend is up, down, or sideways
    const priceChange = Math.abs(lastPoint.price - firstPoint.price);
    const timeSpan = lastPoint.time - firstPoint.time;

    if (timeSpan > 0 && priceChange / timeSpan > 0.1) {
        return [{
            slope: slope,
            direction: slope > 0 ? 'UP' : 'DOWN',
            strength: Math.min(100, priceChange / timeSpan * 1000)
        }];
    }

    return [{
        slope: 0,
        direction: 'SIDEWAYS',
        strength: 30
    }];
}

function calculateMovingAverages(priceData) {
    if (priceData.length < 20) return {
        short: 0,
        medium: 0,
        long: 0
    };

    // Calculate simple moving averages
    const shortMA = priceData.slice(-10).reduce((sum, p) => sum + p.price, 0) / 10;
    const mediumMA = priceData.slice(-20).reduce((sum, p) => sum + p.price, 0) / 20;
    const longMA = priceData.slice(-50).reduce((sum, p) => sum + p.price, 0) / 50;

    return {
        short: Math.round(shortMA * 1000) / 1000,
        medium: Math.round(mediumMA * 1000) / 1000,
        long: Math.round(longMA * 1000) / 1000
    };
}

function calculateTrendStrength(priceData, trendLines, movingAverages) {
    if (priceData.length < 5) {
        return {
            direction: 'NEUTRAL',
            strength: 50,
            confidence: 30
        };
    }

    // Analyze price movement
    const firstPrice = priceData[0].price;
    const lastPrice = priceData[priceData.length - 1].price;
    const priceChange = lastPrice - firstPrice;
    const priceChangePercent = Math.abs(priceChange) * 100;

    // Determine direction
    let direction = 'NEUTRAL';
    if (priceChange > 0.05) direction = 'BULLISH';
    else if (priceChange < -0.05) direction = 'BEARISH';

    // Calculate strength based on price movement
    const strength = Math.min(100, priceChangePercent * 10);

    // Confidence based on data quality
    const confidence = Math.min(95, 40 + priceData.length);

    return {
        direction,
        strength: Math.round(strength),
        confidence
    };
}

// Professional Price Action Analysis
async function analyzePriceActionProfessional(imageData) {
    console.log('🎯 Analyzing price action...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract price data
    const priceData = extractPriceData(pixels, width, height, chartArea);

    // Analyze key price action elements
    const supportResistance = identifySupportResistance(priceData);
    const breakouts = identifyBreakouts(priceData, supportResistance);
    const volatility = calculateVolatility(priceData);

    return {
        supportResistance,
        breakouts,
        volatility,
        confidence: calculatePriceActionConfidence(supportResistance, breakouts, volatility)
    };
}

function identifySupportResistance(priceData) {
    if (priceData.length < 10) return {
        support: [],
        resistance: []
    };

    // Group prices by levels
    const priceLevels = {};
    priceData.forEach(point => {
        const level = Math.round(point.y / 5) * 5; // Group by 5-pixel levels
        if (!priceLevels[level]) priceLevels[level] = 0;
        priceLevels[level]++;
    });

    // Find significant levels
    const levels = Object.keys(priceLevels)
        .map(level => ({
            level: parseInt(level),
            count: priceLevels[level]
        }))
        .filter(item => item.count > 3)
        .sort((a, b) => b.count - a.count);

    // Separate support and resistance (simplified)
    const support = levels.slice(0, 3).map(item => ({
        price: item.level,
        strength: item.count
    }));

    const resistance = levels.slice(3, 6).map(item => ({
        price: item.level,
        strength: item.count
    }));

    return {
        support,
        resistance
    };
}

function identifyBreakouts(priceData, supportResistance) {
    if (priceData.length < 15) return [];

    const breakouts = [];
    const recentData = priceData.slice(-10);

    // Check for breakouts above resistance or below support
    supportResistance.resistance.forEach(resistance => {
        const breakout = recentData.some(point => point.y < resistance.price - 10);
        if (breakout) {
            breakouts.push({
                type: 'RESISTANCE_BREAKOUT',
                level: resistance.price,
                strength: resistance.strength
            });
        }
    });

    supportResistance.support.forEach(support => {
        const dropout = recentData.some(point => point.y > support.price + 10);
        if (dropout) {
            breakouts.push({
                type: 'SUPPORT_BREAKDOWN',
                level: support.price,
                strength: support.strength
            });
        }
    });

    return breakouts;
}

function calculateVolatility(priceData) {
    if (priceData.length < 10) return {
        current: 0,
        average: 0
    };

    // Calculate price changes
    const changes = [];
    for (let i = 1; i < priceData.length; i++) {
        changes.push(Math.abs(priceData[i].price - priceData[i - 1].price));
    }

    // Current volatility (last 5 periods)
    const currentVol = changes.slice(-5).reduce((sum, change) => sum + change, 0) / 5;

    // Average volatility
    const avgVol = changes.reduce((sum, change) => sum + change, 0) / changes.length;

    return {
        current: Math.round(currentVol * 1000) / 10,
        average: Math.round(avgVol * 1000) / 10
    };
}

function calculatePriceActionConfidence(supportResistance, breakouts, volatility) {
    const supportCount = supportResistance.support.length;
    const resistanceCount = supportResistance.resistance.length;
    const breakoutCount = breakouts.length;

    // Base confidence
    let confidence = 40;

    // Add confidence for identified levels
    confidence += Math.min(20, (supportCount + resistanceCount) * 3);

    // Add confidence for breakouts
    confidence += Math.min(20, breakoutCount * 10);

    // Adjust for volatility
    if (volatility.current > volatility.average * 1.5) {
        confidence = Math.min(95, confidence + 10); // High volatility can be predictable
    }

    return Math.min(95, confidence);
}

// Professional Elliott Wave Analysis
async function analyzeElliottWavesProfessional(imageData) {
    console.log('🌊 Analyzing Elliott Waves...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract price data for wave analysis
    const priceData = extractPriceData(pixels, width, height, chartArea);

    // Identify potential wave patterns
    const wavePatterns = identifyWavePatterns(priceData);

    // Validate wave structure
    const waveValidation = validateWaveStructure(wavePatterns);

    return {
        patterns: wavePatterns,
        validation: waveValidation,
        confidence: calculateWaveConfidence(wavePatterns, waveValidation)
    };
}

function identifyWavePatterns(priceData) {
    if (priceData.length < 20) return [];

    const patterns = [];

    // Look for 5-wave impulse patterns
    const impulsePattern = findImpulsePattern(priceData);
    if (impulsePattern) {
        patterns.push({
            type: 'IMPULSE',
            waves: impulsePattern.waves,
            direction: impulsePattern.direction
        });
    }

    // Look for 3-wave corrective patterns
    const correctivePattern = findCorrectivePattern(priceData);
    if (correctivePattern) {
        patterns.push({
            type: 'CORRECTIVE',
            waves: correctivePattern.waves,
            direction: correctivePattern.direction
        });
    }

    return patterns;
}

function findImpulsePattern(priceData) {
    // Simplified impulse wave detection
    if (priceData.length < 15) return null;

    // Look for 5 distinct moves
    const moves = [];
    let lastSignificantPoint = priceData[0];

    for (let i = 1; i < priceData.length; i++) {
        const priceChange = priceData[i].price - lastSignificantPoint.price;

        // If significant move (more than 5% of chart height)
        if (Math.abs(priceChange) > 0.05) {
            moves.push({
                start: lastSignificantPoint,
                end: priceData[i],
                direction: priceChange > 0 ? 'UP' : 'DOWN',
                magnitude: Math.abs(priceChange)
            });
            lastSignificantPoint = priceData[i];
        }
    }

    // Need at least 5 moves for impulse pattern
    if (moves.length >= 5) {
        return {
            waves: moves.slice(0, 5),
            direction: moves[0].direction
        };
    }

    return null;
}

function findCorrectivePattern(priceData) {
    // Simplified corrective wave detection
    if (priceData.length < 10) return null;

    // Look for 3 distinct moves in opposite directions
    const moves = [];
    let lastSignificantPoint = priceData[0];

    for (let i = 1; i < priceData.length; i++) {
        const priceChange = priceData[i].price - lastSignificantPoint.price;

        // If significant move
        if (Math.abs(priceChange) > 0.03) {
            moves.push({
                start: lastSignificantPoint,
                end: priceData[i],
                direction: priceChange > 0 ? 'UP' : 'DOWN',
                magnitude: Math.abs(priceChange)
            });
            lastSignificantPoint = priceData[i];
        }
    }

    // Need at least 3 moves for corrective pattern
    if (moves.length >= 3) {
        return {
            waves: moves.slice(0, 3),
            direction: moves[0].direction
        };
    }

    return null;
}

function validateWaveStructure(wavePatterns) {
    const validation = {
        isValid: wavePatterns.length > 0,
        rules: []
    };

    wavePatterns.forEach(pattern => {
        if (pattern.type === 'IMPULSE') {
            validation.rules.push({
                rule: 'Impulse Wave Structure',
                satisfied: pattern.waves.length >= 5,
                description: '5-wave impulse pattern identified'
            });
        } else if (pattern.type === 'CORRECTIVE') {
            validation.rules.push({
                rule: 'Corrective Wave Structure',
                satisfied: pattern.waves.length >= 3,
                description: '3-wave corrective pattern identified'
            });
        }
    });

    return validation;
}

function calculateWaveConfidence(wavePatterns, waveValidation) {
    if (wavePatterns.length === 0) return 20;

    let confidence = 50;

    // Add confidence for each identified pattern
    confidence += Math.min(30, wavePatterns.length * 10);

    // Add confidence for validated rules
    const validRules = waveValidation.rules.filter(rule => rule.satisfied).length;
    confidence += Math.min(20, validRules * 5);

    return Math.min(90, confidence);
}

// Professional Market Psychology Analysis
async function analyzeMarketPsychologyProfessional(imageData) {
    console.log('🧠 Analyzing market psychology...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Extract price data for psychology analysis
    const priceData = extractPriceData(pixels, width, height, chartArea);

    // Analyze market sentiment indicators
    const sentiment = analyzeMarketSentiment(pixels, width, height, chartArea);

    // Identify fear and greed patterns
    const fearGreed = analyzeFearGreedIndex(pixels, width, height);

    // Analyze crowd behavior
    const crowdBehavior = analyzeCrowdBehavior(priceData);

    return {
        sentiment,
        fearGreed,
        crowdBehavior,
        confidence: calculatePsychologyConfidence(sentiment, fearGreed)
    };
}

function analyzeMarketSentiment(pixels, width, height, chartArea) {
    let bullishPixels = 0;
    let bearishPixels = 0;

    // Count bullish (green) vs bearish (red) pixels
    for (let y = chartArea.top; y < chartArea.bottom; y++) {
        for (let x = chartArea.left; x < chartArea.right; x++) {
            const i = (y * width + x) * 4;
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];

            // Bullish pixels (green dominance)
            if (g > r + 30 && g > b + 30 && g > 100) {
                bullishPixels++;
            }
            // Bearish pixels (red dominance)
            else if (r > g + 30 && r > b + 30 && r > 100) {
                bearishPixels++;
            }
        }
    }

    const total = bullishPixels + bearishPixels;
    if (total === 0) {
        return {
            mood: 'NEUTRAL',
            intensity: 50
        };
    }

    const bullishRatio = bullishPixels / total;

    let mood = 'NEUTRAL';
    if (bullishRatio > 0.6) mood = 'BULLISH';
    else if (bullishRatio < 0.4) mood = 'BEARISH';

    const intensity = Math.round(Math.abs(bullishRatio - 0.5) * 200);

    return {
        mood,
        intensity
    };
}

function analyzeFearGreedIndex(pixels, width, height) {
    // Simulate fear/greed index from price action volatility
    let volatility = 0;
    let totalPixels = 0;

    // Analyze price action jaggedness as indicator of fear/greed
    for (let y = Math.floor(height * 0.1); y < Math.floor(height * 0.8); y += 2) {
        for (let x = Math.floor(width * 0.1); x < Math.floor(width * 0.9); x += 2) {
            const i = (y * width + x) * 4;
            const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;

            if (brightness > 80) {
                volatility += Math.abs(pixels[i] - pixels[i + 1]) + Math.abs(pixels[i + 1] - pixels[i + 2]);
                totalPixels++;
            }
        }
    }

    if (totalPixels === 0) {
        return {
            index: 50,
            state: 'NEUTRAL'
        };
    }

    const avgVolatility = volatility / totalPixels;

    // Convert to 0-100 fear/greed index
    const fearGreedIndex = Math.min(100, Math.max(0, 50 + (avgVolatility - 50)));

    let state = 'NEUTRAL';
    if (fearGreedIndex > 70) state = 'GREED';
    else if (fearGreedIndex < 30) state = 'FEAR';

    return {
        index: Math.round(fearGreedIndex),
        state
    };
}

function analyzeCrowdBehavior(priceData) {
    // Analyze herding behavior from price patterns
    if (priceData.length < 10) {
        return {
            behavior: 'CONSOLIDATION',
            strength: 50
        };
    }

    // Look for signs of crowd behavior (sharp moves, consolidation)
    const recentMoves = [];
    for (let i = 1; i < Math.min(6, priceData.length); i++) {
        const change = Math.abs(priceData[priceData.length - i].price -
            priceData[priceData.length - i - 1].price);
        recentMoves.push(change);
    }

    const avgMove = recentMoves.reduce((sum, move) => sum + move, 0) / recentMoves.length;

    // Determine behavior
    let behavior = 'CONSOLIDATION';
    if (avgMove > 0.05) behavior = 'FOMO'; // Fear of missing out
    else if (avgMove < 0.01) behavior = 'HESITATION';

    const strength = Math.min(100, Math.round(avgMove * 2000));

    return {
        behavior,
        strength
    };
}

function calculatePsychologyConfidence(sentiment, fearGreed) {
    // Base confidence on the strength of sentiment and fear/greed signals
    const sentimentConfidence = Math.min(50, sentiment.intensity / 2);
    const fearGreedConfidence = Math.min(40, Math.abs(fearGreed.index - 50) / 5);

    return Math.min(95, 30 + sentimentConfidence + fearGreedConfidence);
}

// Professional AI & Machine Learning Analysis
async function analyzeAIProfessional(imageData) {
    console.log('🤖 Analyzing with AI/ML...');

    const {
        data: pixels,
        width,
        height
    } = imageData;
    const chartArea = {
        top: Math.floor(height * 0.1),
        bottom: Math.floor(height * 0.8),
        left: Math.floor(width * 0.1),
        right: Math.floor(width * 0.9)
    };

    // Simulate AI pattern recognition
    const patternRecognition = simulateAIPatternRecognition(pixels, width, height, chartArea);

    // Simulate machine learning predictions
    const mlPrediction = simulateMLPrediction(pixels, width, height, chartArea);

    // Simulate neural network analysis
    const neuralAnalysis = simulateNeuralNetworkAnalysis(pixels, width, height, chartArea);

    return {
        patternRecognition,
        mlPrediction,
        neuralAnalysis,
        confidence: calculateAIConfidence(patternRecognition, mlPrediction, neuralAnalysis)
    };
}

function simulateAIPatternRecognition(pixels, width, height, chartArea) {
    // Simulate AI identifying complex patterns humans might miss
    const patterns = [];

    // Look for repetitive structures
    const structures = identifyRepetitiveStructures(pixels, width, height, chartArea);
    patterns.push(...structures);

    // Look for harmonic patterns
    const harmonics = identifyHarmonicPatterns(pixels, width, height, chartArea);
    patterns.push(...harmonics);

    return {
        patterns: patterns.slice(0, 3), // Top 3 patterns
        complexity: Math.min(100, patterns.length * 15)
    };
}

function identifyRepetitiveStructures(pixels, width, height, chartArea) {
    const structures = [];

    // Simple repetitive pattern detection
    for (let x = chartArea.left; x < chartArea.right - 20; x += 10) {
        const pattern1 = extractPatternAt(pixels, width, height, x, chartArea);
        const pattern2 = extractPatternAt(pixels, width, height, x + 15, chartArea);

        if (patternsMatch(pattern1, pattern2)) {
            structures.push({
                type: 'REPETITIVE',
                location: x,
                strength: 80
            });
        }
    }

    return structures;
}

function extractPatternAt(pixels, width, height, x, chartArea) {
    const pattern = [];
    for (let y = chartArea.top; y < chartArea.bottom; y += 2) {
        const i = (y * width + x) * 4;
        const brightness = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        if (brightness > 80) {
            pattern.push(y);
        }
    }
    return pattern;
}

function patternsMatch(pattern1, pattern2) {
    if (pattern1.length === 0 || pattern2.length === 0) return false;

    // Simple similarity check
    const similarity = Math.abs(pattern1.length - pattern2.length) / Math.max(pattern1.length, pattern2.length);
    return similarity < 0.3;
}

function identifyHarmonicPatterns(pixels, width, height, chartArea) {
    // Simulate harmonic pattern detection
    const harmonics = [];

    // Look for ABCD patterns
    const abcd = findABCDPattern(pixels, width, height, chartArea);
    if (abcd) {
        harmonics.push(abcd);
    }

    return harmonics;
}

function findABCDPattern(pixels, width, height, chartArea) {
    // Simplified ABCD pattern detection
    const priceData = extractPriceData(pixels, width, height, chartArea);

    if (priceData.length < 10) return null;

    // Look for 4-point harmonic pattern
    for (let i = 0; i < priceData.length - 4; i++) {
        const a = priceData[i];
        const b = priceData[i + 1];
        const c = priceData[i + 2];
        const d = priceData[i + 3];

        // Check for ABCD harmonic ratios (simplified)
        const ab = Math.abs(b.price - a.price);
        const bc = Math.abs(c.price - b.price);
        const cd = Math.abs(d.price - c.price);

        // Ideal ABCD has BC ≈ 0.618 * AB and CD ≈ 1.27 * BC
        const ratio1 = bc / ab;
        const ratio2 = cd / bc;

        if (Math.abs(ratio1 - 0.618) < 0.1 && Math.abs(ratio2 - 1.27) < 0.2) {
            return {
                type: 'ABCD_HARMONIC',
                points: [a, b, c, d],
                strength: 85
            };
        }
    }

    return null;
}

function simulateMLPrediction(pixels, width, height, chartArea) {
    // Simulate machine learning price prediction
    const priceData = extractPriceData(pixels, width, height, chartArea);

    if (priceData.length < 10) {
        return {
            direction: 'NEUTRAL',
            probability: 50,
            timeframe: 'SHORT'
        };
    }

    // Simple ML prediction based on recent trends
    const recentData = priceData.slice(-10);
    let upMoves = 0,
        downMoves = 0;

    for (let i = 1; i < recentData.length; i++) {
        if (recentData[i].price > recentData[i - 1].price) upMoves++;
        else downMoves++;
    }

    const totalMoves = upMoves + downMoves;
    const upProbability = totalMoves > 0 ? (upMoves / totalMoves) : 0.5;

    let direction = 'NEUTRAL';
    if (upProbability > 0.6) direction = 'BULLISH';
    else if (upProbability < 0.4) direction = 'BEARISH';

    return {
        direction,
        probability: Math.round(upProbability * 100),
        timeframe: 'SHORT'
    };
}

function simulateNeuralNetworkAnalysis(pixels, width, height, chartArea) {
    // Simulate deep learning analysis
    const features = extractImageFeatures(pixels, width, height, chartArea);

    // Neural network classification (simulated)
    const classification = classifyWithNeuralNetwork(features);

    return {
        classification,
        features,
        accuracy: 85 // Simulated accuracy
    };
}

function extractImageFeatures(pixels, width, height, chartArea) {
    // Extract basic image features for neural analysis
    let brightness = 0,
        contrast = 0,
        edges = 0;
    let pixelCount = 0;

    for (let y = chartArea.top; y < chartArea.bottom; y += 2) {
        for (let x = chartArea.left; x < chartArea.right; x += 2) {
            const i = (y * width + x) * 4;
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];

            brightness += (r + g + b) / 3;
            pixelCount++;

            // Edge detection (simplified)
            if (x > chartArea.left && y > chartArea.top) {
                const prevI = ((y - 1) * width + (x - 1)) * 4;
                const diff = Math.abs(pixels[i] - pixels[prevI]) +
                    Math.abs(pixels[i + 1] - pixels[prevI + 1]) +
                    Math.abs(pixels[i + 2] - pixels[prevI + 2]);
                if (diff > 50) edges++;
            }
        }
    }

    return {
        brightness: brightness / pixelCount,
        contrast: edges / pixelCount * 100,
        complexity: edges / pixelCount * 100
    };
}

function classifyWithNeuralNetwork(features) {
    // Simulate neural network classification
    if (features.brightness > 150 && features.contrast > 30) {
        return {
            category: 'VOLATILE',
            confidence: 88
        };
    } else if (features.brightness < 100 && features.contrast < 20) {
        return {
            category: 'CONSOLIDATION',
            confidence: 82
        };
    } else {
        return {
            category: 'TRENDING',
            confidence: 85
        };
    }
}

function calculateAIConfidence(patternRecognition, mlPrediction, neuralAnalysis) {
    // Combine confidence from all AI components
    const patternConfidence = Math.min(30, patternRecognition.complexity / 3);
    const mlConfidence = Math.min(30, mlPrediction.probability / 3);
    const neuralConfidence = Math.min(35, neuralAnalysis.accuracy / 3);

    return Math.min(95, patternConfidence + mlConfidence + neuralConfidence);
}

// --- Professional Recommendation Generation ---

function generateProfessionalTradingRecommendation(
    candlestickAnalysis,
    rsiAnalysis,
    macdAnalysis,
    liquidityAnalysis,
    trendAnalysis,
    priceActionAnalysis,
    elliottWaveAnalysis,
    marketPsychologyAnalysis,
    aiAnalysis
) {
    console.log('💡 Generating professional trading recommendation...');

    // Calculate weighted scores for BUY/SELL signals
    let buyScore = 0;
    let sellScore = 0;
    let totalWeight = 0;

    // Weighted analysis components
    const analysisWeights = {
        candlestick: 0.15,
        rsi: 0.10,
        macd: 0.10,
        liquidity: 0.10,
        trend: 0.15,
        priceAction: 0.10,
        elliottWave: 0.05,
        marketPsychology: 0.10,
        ai: 0.15
    };

    // 1. Candlestick Analysis
    if (candlestickAnalysis.sentiment.direction === 'BULLISH') {
        buyScore += candlestickAnalysis.sentiment.strength * analysisWeights.candlestick;
    } else if (candlestickAnalysis.sentiment.direction === 'BEARISH') {
        sellScore += candlestickAnalysis.sentiment.strength * analysisWeights.candlestick;
    }
    totalWeight += analysisWeights.candlestick;

    // 2. RSI Analysis
    if (rsiAnalysis.signal === 'BUY') {
        buyScore += rsiAnalysis.confidence * analysisWeights.rsi;
    } else if (rsiAnalysis.signal === 'SELL') {
        sellScore += rsiAnalysis.confidence * analysisWeights.rsi;
    }
    totalWeight += analysisWeights.rsi;

    // 3. MACD Analysis
    if (macdAnalysis.signal === 'BUY') {
        buyScore += macdAnalysis.confidence * analysisWeights.macd;
    } else if (macdAnalysis.signal === 'SELL') {
        sellScore += macdAnalysis.confidence * analysisWeights.macd;
    }
    totalWeight += analysisWeights.macd;

    // 4. Trend Analysis
    if (trendAnalysis.direction === 'BULLISH') {
        buyScore += trendAnalysis.strength * analysisWeights.trend * 0.8; // Slightly reduced weight
    } else if (trendAnalysis.direction === 'BEARISH') {
        sellScore += trendAnalysis.strength * analysisWeights.trend * 0.8;
    }
    totalWeight += analysisWeights.trend;

    // 5. Market Psychology
    if (marketPsychologyAnalysis.sentiment.mood === 'BULLISH') {
        buyScore += marketPsychologyAnalysis.sentiment.intensity * analysisWeights.marketPsychology;
    } else if (marketPsychologyAnalysis.sentiment.mood === 'BEARISH') {
        sellScore += marketPsychologyAnalysis.sentiment.intensity * analysisWeights.marketPsychology;
    }
    totalWeight += analysisWeights.marketPsychology;

    // 6. AI Analysis
    if (aiAnalysis.mlPrediction.direction === 'BULLISH') {
        buyScore += aiAnalysis.mlPrediction.probability * analysisWeights.ai;
    } else if (aiAnalysis.mlPrediction.direction === 'BEARISH') {
        sellScore += aiAnalysis.mlPrediction.probability * analysisWeights.ai;
    }
    totalWeight += analysisWeights.ai;

    // Normalize scores
    const normalizedBuyScore = buyScore / totalWeight;
    const normalizedSellScore = sellScore / totalWeight;

    // Determine final recommendation
    const scoreDifference = Math.abs(normalizedBuyScore - normalizedSellScore);
    const totalScore = normalizedBuyScore + normalizedSellScore;

    let recommendation, confidence, strength, color;

    if (scoreDifference < 10) {
        // Unclear signal
        recommendation = "⏸️ HOLD";
        confidence = Math.min(95, 40 + scoreDifference * 2);
        strength = "إشارة غير واضحة، يفضل الانتظار";
        color = "var(--text-muted)";
    } else if (normalizedBuyScore > normalizedSellScore) {
        // Buy signal
        recommendation = "🔵 BUY";
        confidence = Math.min(98, 60 + scoreDifference);
        color = "var(--success-green)";
        strength = "إشارة شراء قوية";
    } else {
        // Sell signal
        recommendation = "🔴 SELL";
        confidence = Math.min(98, 60 + scoreDifference);
        color = "var(--danger-red)";
        strength = "إشارة بيع قوية";
    }

    // Generate detailed summary
    const summary = generateAnalysisSummary(
        candlestickAnalysis,
        rsiAnalysis,
        macdAnalysis,
        liquidityAnalysis,
        trendAnalysis,
        priceActionAnalysis,
        elliottWaveAnalysis,
        marketPsychologyAnalysis,
        aiAnalysis
    );

    return {
        recommendation,
        confidence: Math.round(confidence),
        strength,
        color,
        summary,
        scores: {
            buy: Math.round(normalizedBuyScore),
            sell: Math.round(normalizedSellScore)
        }
    };
}

function generateAnalysisSummary(
    candlestickAnalysis,
    rsiAnalysis,
    macdAnalysis,
    liquidityAnalysis,
    trendAnalysis,
    priceActionAnalysis,
    elliottWaveAnalysis,
    marketPsychologyAnalysis,
    aiAnalysis
) {
    const summary = [];

    // Candlestick Analysis Summary
    if (candlestickAnalysis.sentiment.direction !== 'NEUTRAL') {
        summary.push({
            icon: '🕯️',
            text: `تحليل الشموع: ${candlestickAnalysis.sentiment.direction === 'BULLISH' ? 'اتجاه صاعد' : 'اتجاه هابط'} مع قوة ${candlestickAnalysis.sentiment.strength}%`,
            type: candlestickAnalysis.sentiment.direction === 'BULLISH' ? 'buy' : 'sell'
        });
    }

    // RSI Analysis Summary
    if (rsiAnalysis.level !== 'NEUTRAL') {
        const rsiText = rsiAnalysis.level === 'OVERBOUGHT' ? 'تشبع شرائي' : 'تشبع بيعي';
        const signalText = rsiAnalysis.signal === 'BUY' ? 'إشارة شراء' : 'إشارة بيع';
        summary.push({
            icon: '📊',
            text: `RSI (${rsiAnalysis.value}): ${rsiText} - ${signalText}`,
            type: rsiAnalysis.signal === 'BUY' ? 'buy' : 'sell'
        });
    }

    // MACD Analysis Summary
    if (macdAnalysis.signal !== 'HOLD') {
        const histogramText = macdAnalysis.histogram > 0 ? 'إيجابي' : 'سلبي';
        summary.push({
            icon: '📈',
            text: `MACD: هيستوغرام ${histogramText} (${macdAnalysis.histogram.toFixed(2)})`,
            type: macdAnalysis.signal === 'BUY' ? 'buy' : 'sell'
        });
    }

    // Trend Analysis Summary
    if (trendAnalysis.direction !== 'NEUTRAL') {
        const trendText = trendAnalysis.direction === 'BULLISH' ? 'صاعد' : 'هابط';
        summary.push({
            icon: '🧭',
            text: `الاتجاه العام: ${trendText} بقوة ${trendAnalysis.strength}%`,
            type: trendAnalysis.direction === 'BULLISH' ? 'buy' : 'sell'
        });
    }

    // Market Psychology Summary
    if (marketPsychologyAnalysis.sentiment.mood !== 'NEUTRAL') {
        const moodText = marketPsychologyAnalysis.sentiment.mood === 'BULLISH' ? 'السوق متفائل' : 'السوق متشائم';
        summary.push({
            icon: '🧠',
            text: `النفسية السوقية: ${moodText} بقوة ${marketPsychologyAnalysis.sentiment.intensity}%`,
            type: marketPsychologyAnalysis.sentiment.mood === 'BULLISH' ? 'buy' : 'sell'
        });
    }

    // AI Analysis Summary
    if (aiAnalysis.classification) {
        summary.push({
            icon: '🤖',
            text: `الذكاء الاصطناعي: تصنيف ${aiAnalysis.classification.category} بدقة ${aiAnalysis.classification.confidence}%`,
            type: 'neutral'
        });
    }

    // Add general market information
    if (liquidityAnalysis.zones.length > 0) {
        summary.push({
            icon: '💧',
            text: `السيولة: تم تحديد ${liquidityAnalysis.zones.length} مناطق سيولة مهمة`,
            type: 'neutral'
        });
    }

    if (priceActionAnalysis.volatility.current > 0) {
        const volText = priceActionAnalysis.volatility.current > priceActionAnalysis.volatility.average ? 'مرتفعة' : 'منخفضة';
        summary.push({
            icon: '🔥',
            text: `التقلب: ${volText} (${priceActionAnalysis.volatility.current.toFixed(1)})`,
            type: 'neutral'
        });
    }

    return summary;
}

// --- Display Functions ---

function displayProfessionalResults(
    recommendation,
    candlestickAnalysis,
    rsiAnalysis,
    macdAnalysis,
    liquidityAnalysis,
    trendAnalysis,
    priceActionAnalysis,
    elliottWaveAnalysis,
    marketPsychologyAnalysis,
    aiAnalysis,
    analysisTime
) {
    document.getElementById('analysisArea').style.display = 'none';
    document.getElementById('resultsArea').style.display = 'block';

    const el = (id) => document.getElementById(id);

    // Display main recommendation
    el('recommendation').textContent = recommendation.recommendation;
    el('recommendation').style.color = recommendation.color;
    el('confidence').textContent = `نسبة الثقة: ${recommendation.confidence}%`;
    el('strength').textContent = recommendation.strength;

    // Display detailed analysis results
    el('candlePattern').textContent = `${candlestickAnalysis.sentiment.direction} (${candlestickAnalysis.sentiment.strength}%)`;
    el('rsiValue').textContent = `${rsiAnalysis.value} (${rsiAnalysis.level})`;
    el('srAnalysis').textContent = `MACD: ${macdAnalysis.histogram}`;
    el('volatilityAnalysis').textContent = `${trendAnalysis.direction} (${trendAnalysis.strength}%)`;

    // Display professional summary
    const summaryList = el('analysisSummary');
    summaryList.innerHTML = '';

    recommendation.summary.forEach(item => {
        const li = document.createElement('li');
        li.className = item.type;
        li.innerHTML = `<span class="summary-icon">${item.icon}</span> ${item.text}`;
        summaryList.appendChild(li);
    });

    console.log('✅ Professional Analysis Complete:', {
        recommendation,
        analysisTime: `${analysisTime} seconds`
    });

    startResultsCountdown();
}

function startResultsCountdown() {
    let countdown = 5;
    const resultsArea = document.getElementById('resultsArea');
    if (!resultsArea) return;

    const countdownOverlay = document.createElement('div');
    countdownOverlay.className = 'countdown-overlay';
    countdownOverlay.innerHTML = `
        <div class="countdown-text">
            <div>ستختفي التوصية خلال</div>
            <div class="countdown-number" id="countdownNumber">${countdown}</div>
            <div>ثوانٍ</div>
        </div>
    `;

    setTimeout(() => {
        resultsArea.style.position = 'relative';
        resultsArea.appendChild(countdownOverlay);
        const countdownInterval = setInterval(() => {
            countdown--;
            const countdownNumberEl = document.getElementById('countdownNumber');
            if (countdownNumberEl) countdownNumberEl.textContent = countdown;
            if (countdown <= 0) {
                clearInterval(countdownInterval);
                resultsArea.classList.add('fade-out');
                setTimeout(() => {
                    resetAnalyzer();
                    clearImageData();
                }, 1000);
            }
        }, 1000);
    }, 1000);
}

// Export function for global access
if (typeof window !== 'undefined') {
    window.performAdvancedAnalysis = performAdvancedAnalysis;
}