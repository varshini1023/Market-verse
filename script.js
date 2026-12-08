const topics = [
    {
        icon: "🌐",
        title: "Stock Market Fundamentals",
        description: "Understand shares, stock exchanges, market capitalisation, bull and bear markets.",
        link: "pages/fundamentals.html"
    },
    {
        icon: "🇮🇳",
        title: "Indian Market Structure",
        description: "Explore NSE, BSE, SEBI, NIFTY, SENSEX, IPOs and Demat accounts.",
        link: "pages/indian-markets.html"
    },
    {
        icon: "💰",
        title: "Investment Options",
        description: "Discover stocks, mutual funds, ETFs, bonds, gold and other investments.",
        link: "pages/investments.html"
    },
    {
        icon: "📊",
        title: "Investing & Trading",
        description: "Explore investment styles, trading strategies and market orders.",
        link: "pages/trading.html"
    },
    {
        icon: "🔍",
        title: "Fundamental Analysis",
        description: "Understand financial statements, ratios, profitability and valuation.",
        link: "pages/fundamental-analysis.html"
    },
    {
        icon: "🏢",
        title: "Company & Peer Analysis",
        description: "Explore business models, competitors, industries and company performance.",
        link: "pages/company-analysis.html"
    },
    {
        icon: "📈",
        title: "Technical Analysis",
        description: "Discover candlesticks, indicators, chart patterns and market trends.",
        link: "pages/technical-analysis.html"
    },
    {
        icon: "⚡",
        title: "Derivatives",
        description: "Explore futures, options, Greeks, strategies and their risks.",
        link: "pages/derivatives.html"
    },
    {
        icon: "🛡️",
        title: "Risk Management",
        description: "Understand diversification, position sizing, stop-loss and portfolio risks.",
        link: "pages/risk-management.html"
    },
    {
        icon: "🧠",
        title: "Trading Psychology",
        description: "Explore fear, greed, FOMO, behavioural biases and discipline.",
        link: "pages/psychology.html"
    },
    {
        icon: "🌍",
        title: "Economy & Financial News",
        description: "Discover inflation, GDP, RBI policies, interest rates and global markets.",
        link: "pages/economy.html"
    },
    {
        icon: "⚖️",
        title: "Taxes & Regulations",
        description: "Understand SEBI, STCG, LTCG, STT, investor protection and scams.",
        link: "pages/taxation.html"
    },
    {
        icon: "🧮",
        title: "Financial Tools",
        description: "Experiment with calculators, comparisons and financial simulations.",
        link: "pages/financial-tools.html"
    },
    {
        icon: "📚",
        title: "Financial Dictionary",
        description: "Explore important financial terminology through a searchable A–Z collection.",
        link: "pages/dictionary.html"
    }
];

const topicGrid = document.getElementById("topicGrid");

topics.forEach((topic, index) => {

    const card = document.createElement("div");

    card.className = "topic-card";

    card.innerHTML = `
        <div class="topic-icon">${topic.icon}</div>

        <h3>${topic.title}</h3>

        <p>${topic.description}</p>

        <a href="${topic.link}">Explore Topic ↗</a>
    `;

    topicGrid.appendChild(card);

});

// MARKETVERSE CONCEPT SEARCH

const conceptIndex = [
    { name: "IPO", keywords: "initial public offering new listing", page: "pages/indian-markets.html" },
    { name: "Stock Exchange", keywords: "NSE BSE exchange", page: "pages/indian-markets.html" },
    { name: "Nifty 50", keywords: "nifty index india", page: "pages/indian-markets.html" },
    { name: "Sensex", keywords: "sensex index india", page: "pages/indian-markets.html" },
    { name: "Mutual Funds", keywords: "SIP investment fund", page: "pages/investments.html" },
    { name: "ETF", keywords: "exchange traded fund", page: "pages/investments.html" },
    { name: "Fixed Deposits", keywords: "FD savings bank", page: "pages/investments.html" },
    { name: "Intraday Trading", keywords: "day trading", page: "pages/trading.html" },
    { name: "P/E Ratio", keywords: "price earnings valuation", page: "pages/fundamental-analysis.html" },
    { name: "EPS", keywords: "earnings per share", page: "pages/fundamental-analysis.html" },
    { name: "ROE", keywords: "return on equity", page: "pages/fundamental-analysis.html" },
    { name: "Market Capitalisation", keywords: "market cap company size", page: "pages/company-analysis.html" },
    { name: "Candlestick Charts", keywords: "charts technical analysis", page: "pages/technical-analysis.html" },
    { name: "Support and Resistance", keywords: "price levels chart", page: "pages/technical-analysis.html" },
    { name: "Futures and Options", keywords: "F&O derivatives options", page: "pages/derivatives.html" },
    { name: "Stop Loss", keywords: "risk protection trading", page: "pages/risk-management.html" },
    { name: "Inflation", keywords: "price rise economy", page: "pages/economy.html" },
    { name: "Compounding", keywords: "compound interest returns", page: "pages/financial-tools.html" }
];

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    searchResults.innerHTML = "";

    if (query === "") return;

    const matches = conceptIndex.filter(item =>
        (item.name + " " + item.keywords).toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        searchResults.innerHTML = "<p>No matching concepts found.</p>";
        return;
    }

    matches.forEach(item => {
        const result = document.createElement("a");
        result.href = item.page;
        result.textContent = item.name + " →";
        searchResults.appendChild(result);
    });
});
const topicContentData = {
    "Stock Market Fundamentals": [
        {
            title: "What is a Stock Market?",
            explanation: "A stock market is a marketplace where people buy and sell shares of companies.",
            example: "Imagine a marketplace where people trade small ownership portions of businesses instead of physical products.",
            insight: "Stock markets help companies raise money and allow investors to participate in business growth."
        },
        {
            title: "What is a Share?",
            explanation: "A share represents a small unit of ownership in a company.",
            example: "If a company has 1,000 shares and you own 10, you own 1% of its shares.",
            insight: "Owning shares makes you a shareholder."
        },
        {
            title: "Why Do Companies Sell Shares?",
            explanation: "Companies issue shares to raise money for business activities.",
            example: "A company may raise funds to build a new factory or expand into another city.",
            insight: "Investors provide capital in exchange for ownership."
        },
        {
            title: "How Does the Market Work?",
            explanation: "Buyers and sellers place orders through brokers. Stock exchanges match compatible orders.",
            example: "In India, NSE and BSE are the two major stock exchanges.",
            insight: "Share prices change according to buying and selling activity."
        },
        {
            title: "How Do Investors Make Money?",
            explanation: "Investors may earn through capital appreciation and dividends.",
            example: "Buy 5 shares at ₹200 and sell them at ₹240. Your profit is ₹200.",
            insight: "Returns are not guaranteed. Share prices can also fall."
        },
        {
            title: "Understanding Market Risks",
            explanation: "Stock market investments involve uncertainty and the possibility of losing money.",
            example: "Buying a share at ₹100 and selling it at ₹80 results in a ₹20 loss per share.",
            insight: "Research, diversification and risk management are important."
        },
        ,
{
    title: "Primary Market vs Secondary Market",
    explanation: "The primary market is where new securities are issued. The secondary market is where existing securities are traded between investors.",
    example: "Buying shares during an IPO happens in the primary market. Buying the same shares later through NSE happens in the secondary market.",
    insight: "Companies raise fresh capital in the primary market, while the secondary market provides liquidity."
},
{
    title: "What is an IPO?",
    explanation: "An Initial Public Offering (IPO) is when a private company offers its shares to the public for the first time.",
    example: "A company launches an IPO to raise funds and become publicly listed.",
    insight: "An IPO gives public investors an opportunity to become shareholders."
},
{
    title: "What is a Shareholder?",
    explanation: "A shareholder is a person or institution that owns shares in a company.",
    example: "If you purchase 20 shares of a company, you become one of its shareholders.",
    insight: "Shareholders may receive dividends and voting rights depending on the type of shares."
},
{
    title: "What is a Stock Price?",
    explanation: "A stock price is the current price at which a share is traded in the market.",
    example: "If one share is trading at ₹500, buying 10 shares costs ₹5,000 before charges.",
    insight: "A stock price changes continuously during market trading hours."
},
{
    title: "Why Do Stock Prices Rise and Fall?",
    explanation: "Prices change because of demand and supply, company performance, economic conditions and investor expectations.",
    example: "If many investors want to buy a company's shares, its price may rise.",
    insight: "A rising price does not always mean a company is financially strong."
},
{
    title: "What is Market Capitalisation?",
    explanation: "Market capitalisation is the total market value of a company's outstanding shares.",
    example: "A company with 10 lakh shares priced at ₹100 has a market capitalisation of ₹10 crore.",
    insight: "It helps investors understand a company's market size."
},
{
    title: "Large-Cap, Mid-Cap and Small-Cap",
    explanation: "Companies are commonly grouped by market capitalisation into large-cap, mid-cap and small-cap categories.",
    example: "A well-established large company is generally considered large-cap, while a smaller listed company may be small-cap.",
    insight: "Company size can influence growth potential and investment risk."
},
{
    title: "What is a Bull Market?",
    explanation: "A bull market is a period when stock prices generally rise and investor confidence is strong.",
    example: "When the NIFTY 50 rises consistently over a period, the market may be described as bullish.",
    insight: "Bull markets can create opportunities, but prices can still fall."
},
{
    title: "What is a Bear Market?",
    explanation: "A bear market is a period of significant and sustained decline in stock prices.",
    example: "When investors become worried about the economy, widespread selling may push prices down.",
    insight: "Understanding market cycles helps investors avoid panic-driven decisions."
},
{
    title: "What is Liquidity?",
    explanation: "Liquidity describes how easily an investment can be bought or sold without significantly affecting its price.",
    example: "A heavily traded company share is generally easier to sell than a share with very few buyers.",
    insight: "Low liquidity can make it difficult to exit an investment at your desired price."
},
{
    title: "What is a Stock Market Index?",
    explanation: "A stock market index tracks the performance of a selected group of stocks.",
    example: "NIFTY 50 tracks 50 major companies listed on the NSE.",
    insight: "Indices help investors understand the overall direction of a market."
},
{
    title: "What is a Trading Session?",
    explanation: "A trading session is the period during which a stock exchange allows regular buying and selling.",
    example: "The normal equity market session in India runs from 9:15 AM to 3:30 PM on trading days.",
    insight: "Market timings, holidays and special sessions can affect when orders are executed."
}
    ],
        "Indian Market Structure": [
        {
            title: "What is the Indian Stock Market?",
            explanation: "The Indian stock market is a platform where investors buy and sell shares of companies listed in India.",
            example: "An investor can purchase shares of companies such as Reliance or TCS through a registered broker.",
            insight: "It helps companies raise capital and gives investors opportunities to participate in business growth."
        },
        {
            title: "What is NSE?",
            explanation: "NSE stands for National Stock Exchange. It is one of India's major stock exchanges.",
            example: "Investors trade shares of listed companies through NSE using brokers.",
            insight: "NSE provides an electronic platform for transparent and efficient trading."
        },
        {
            title: "What is BSE?",
            explanation: "BSE stands for Bombay Stock Exchange, one of the oldest stock exchanges in Asia.",
            example: "Companies such as TCS and Reliance are listed on BSE.",
            insight: "BSE provides a marketplace for buying and selling securities."
        },
        {
            title: "What is SEBI?",
            explanation: "SEBI stands for Securities and Exchange Board of India. It regulates India's securities market.",
            example: "SEBI creates rules to protect investors and regulate stock market participants.",
            insight: "It promotes fair practices, transparency and investor protection."
        },
        {
            title: "What are NIFTY 50 and SENSEX?",
            explanation: "They are major stock market indices that represent the performance of selected companies.",
            example: "NIFTY 50 tracks 50 companies listed on NSE, while SENSEX tracks 30 companies listed on BSE.",
            insight: "They help investors understand the overall direction of the Indian stock market."
        },
        {
            title: "What is a Demat Account?",
            explanation: "A Demat account holds shares and other securities in electronic form.",
            example: "When you purchase shares, they are credited to your Demat account.",
            insight: "It makes holding and transferring securities easier and safer."
        }
        
    ],
        "Investment Options": [
        {
            title: "What are Investment Options?",
            explanation: "Investment options are different ways of putting money into assets with the aim of earning returns over time.",
            example: "You can invest in stocks, mutual funds, bonds, gold and fixed deposits.",
            insight: "Each investment option has different returns, risks and time horizons."
        },
        {
            title: "What are Stocks (Equity)?",
            explanation: "Stocks represent ownership in a company.",
            example: "Buying shares of Infosys makes you a part-owner of the company.",
            insight: "Stocks offer growth potential but their prices can fluctuate."
        },
        {
            title: "What are Mutual Funds?",
            explanation: "A mutual fund collects money from multiple investors and invests it in a portfolio of assets.",
            example: "An equity mutual fund invests pooled money in shares of different companies.",
            insight: "Professional fund management and diversification are key features."
        },
        {
            title: "What are ETFs?",
            explanation: "Exchange-Traded Funds are investment funds that trade on stock exchanges like shares.",
            example: "A NIFTY 50 ETF aims to track the performance of the NIFTY 50 index.",
            insight: "ETFs offer diversification and can be bought or sold during market hours."
        },
        {
            title: "What are Bonds?",
            explanation: "A bond is a debt instrument through which an investor lends money to a government or organisation.",
            example: "When you purchase a government bond, you are lending money to the government.",
            insight: "Bonds generally provide interest payments, but they also carry risks such as credit and interest-rate risk."
        },
        {
            title: "Gold as an Investment",
            explanation: "Gold is an asset people use to diversify investments and preserve wealth.",
            example: "You can invest in physical gold, Gold ETFs or Sovereign Gold Bonds when available.",
            insight: "Gold prices fluctuate and it does not guarantee returns."
        }
    ],
    "Investing & Trading": [
    {
        title: "Investing vs Trading",
        explanation: "Investing focuses on holding assets for long-term growth, while trading involves buying and selling assets more frequently to benefit from price movements.",
        example: "An investor may hold company shares for 5 years, while a trader may buy and sell them within a day.",
        insight: "Investing generally focuses on long-term wealth creation, while trading requires active decisions and risk management."
    },
    {
        title: "Types of Investors",
        explanation: "Investors can be classified according to their goals, time horizon and investment approach.",
        example: "A long-term investor may choose to hold shares for several years, while a value investor searches for undervalued companies.",
        insight: "Different investors follow different strategies based on their financial goals and risk tolerance."
    },
    {
        title: "Types of Traders",
        explanation: "Traders use different timeframes and strategies to participate in market price movements.",
        example: "Day traders close positions within the same day, while swing traders may hold positions for several days or weeks.",
        insight: "Every trading style requires discipline, planning and risk control."
    },
    {
        title: "What is a Market Order?",
        explanation: "A market order instructs a broker to buy or sell a security immediately at the best available price.",
        example: "If a share is trading around ₹500, a market buy order attempts to purchase it at the available market price.",
        insight: "Execution is prioritised, but the final price is not guaranteed."
    },
    {
        title: "What is a Limit Order?",
        explanation: "A limit order allows you to specify the maximum price you are willing to pay when buying or the minimum price you will accept when selling.",
        example: "If a share is trading at ₹500, you can place a buy limit order at ₹480. It will execute only if a matching seller is available at your price or lower.",
        insight: "You control the price, but execution is not guaranteed."
    },
    {
        title: "Intraday vs Delivery Trading",
        explanation: "Intraday trading involves buying and selling shares within the same trading day. Delivery trading involves holding purchased shares beyond the trading session.",
        example: "Buying a share in the morning and selling it before market close is intraday trading. Holding it for several months is delivery investing.",
        insight: "Intraday trading involves frequent decisions and risks, while delivery allows longer holding periods."
    }
],
 "Fundamental Analysis": [
    {
        title: "What is Fundamental Analysis?",
        explanation: "Fundamental analysis is a method of evaluating a company by studying its financial performance, business model, management and future growth potential.",
        example: "Before investing in a company, an investor studies its revenue, profits, debt and business growth.",
        insight: "It helps investors understand the financial health and estimated value of a company."
    },
    {
        title: "Understanding Financial Statements",
        explanation: "Financial statements are reports that show a company's financial performance and position.",
        example: "An annual report contains the balance sheet, income statement and cash flow statement.",
        insight: "These statements help investors understand how a company earns, spends and manages money."
    },
    {
        title: "Revenue and Expenses",
        explanation: "Revenue is the money a company earns from its business activities, while expenses are the costs incurred to operate the business.",
        example: "A company earns ₹10 lakh from sales and spends ₹6 lakh on expenses.",
        insight: "Comparing revenue and expenses helps evaluate business performance."
    },
    {
        title: "Profit and Profit Margins",
        explanation: "Profit is the amount remaining after expenses are deducted from revenue. Profit margin shows profit as a percentage of revenue.",
        example: "If revenue is ₹10 lakh and profit is ₹2 lakh, the profit margin is 20%.",
        insight: "Higher and consistent profit margins may indicate better cost control and business efficiency."
    },
    {
        title: "Earnings Per Share (EPS)",
        explanation: "EPS measures how much profit a company earns for each outstanding share.",
        example: "If a company earns ₹10 crore and has 1 crore shares, its EPS is ₹10.",
        insight: "EPS helps investors compare a company's earnings performance over time."
    },
    {
        title: "Price-to-Earnings (P/E) Ratio",
        explanation: "The P/E ratio compares a company's share price with its earnings per share.",
        example: "If a share price is ₹200 and its EPS is ₹10, its P/E ratio is 20.",
        insight: "A high or low P/E ratio should be compared with similar companies and growth expectations. It does not automatically indicate whether a stock is expensive or cheap."
    },
        {
        title: "Return on Equity (ROE)",
        explanation: "ROE measures how efficiently a company uses shareholders' money to generate profit.",
        example: "If a company earns ₹20 lakh profit on ₹1 crore shareholder equity, its ROE is 20%.",
        insight: "A consistently strong ROE can indicate efficient use of shareholder funds."
    },
    {
        title: "Return on Capital Employed (ROCE)",
        explanation: "ROCE measures how efficiently a company generates operating profit from the total capital employed in its business.",
        example: "If EBIT is ₹30 lakh and capital employed is ₹2 crore, ROCE is 15%.",
        insight: "It is particularly useful when comparing companies that require significant capital to operate."
    },
    {
        title: "Return on Assets (ROA)",
        explanation: "ROA measures how efficiently a company uses its assets to generate profit.",
        example: "If net profit is ₹10 lakh and total assets are ₹1 crore, ROA is 10%.",
        insight: "It helps evaluate how productively a company uses its resources."
    },
    {
        title: "Debt-to-Equity Ratio",
        explanation: "This ratio compares a company's total debt with its shareholders' equity.",
        example: "If debt is ₹50 lakh and equity is ₹1 crore, the debt-to-equity ratio is 0.5.",
        insight: "Higher debt can increase financial risk, although suitable levels vary by industry."
    },
    {
        title: "Current Ratio",
        explanation: "The current ratio measures whether a company can meet its short-term obligations using its short-term assets.",
        example: "Current assets of ₹20 lakh divided by current liabilities of ₹10 lakh gives a ratio of 2.",
        insight: "It helps assess a company's short-term financial strength."
    },
    {
        title: "Operating Profit Margin",
        explanation: "Operating profit margin shows how much operating profit a company earns from its revenue.",
        example: "If operating profit is ₹15 lakh and revenue is ₹1 crore, the margin is 15%.",
        insight: "It helps evaluate the efficiency of a company's core business operations."
    },
    {
        title: "Cash Flow Analysis",
        explanation: "Cash flow analysis examines the actual money entering and leaving a business.",
        example: "A company may report profits but still struggle if customers have not paid their outstanding bills.",
        insight: "Positive operating cash flow can indicate that the core business generates cash."
    },
    {
        title: "Dividend Yield",
        explanation: "Dividend yield measures annual dividend income as a percentage of the current share price.",
        example: "If annual dividends are ₹10 per share and the share price is ₹200, dividend yield is 5%.",
        insight: "It helps income-focused investors compare dividend-paying companies."
    }
 ],
 "Company & Peer Analysis": [
    {
        title: "Understanding a Company's Business Model",
        explanation: "A business model explains how a company creates value, serves customers and earns revenue.",
        example: "A company like Zomato earns revenue through food delivery commissions, platform services and advertising.",
        insight: "Understanding the business model helps investors know how a company operates and generates income."
    },
    {
        title: "How Do Companies Make Money?",
        explanation: "Companies generate income through selling products, providing services, subscriptions, licensing and other business activities.",
        example: "TCS earns revenue by providing IT consulting, software and technology services to businesses.",
        insight: "Knowing the main sources of revenue helps investors evaluate business stability."
    },
    {
        title: "What is Market Share?",
        explanation: "Market share represents the percentage of total industry sales controlled by a particular company.",
        example: "If a company generates ₹20 crore in an industry worth ₹100 crore, its market share is 20%.",
        insight: "A growing market share may indicate stronger competition and customer demand."
    },
    {
        title: "Competitor Analysis",
        explanation: "Competitor analysis involves comparing a company with other businesses offering similar products or services.",
        example: "Comparing Airtel and Jio helps investors examine their customers, revenue, pricing and profitability.",
        insight: "A company should be evaluated against relevant competitors rather than in isolation."
    },
    {
        title: "Understanding Industry Analysis",
        explanation: "Industry analysis studies the overall business sector, its growth, competition, opportunities and challenges.",
        example: "The automobile industry may be influenced by fuel prices, electric vehicle adoption and government policies.",
        insight: "Even a financially strong company can face difficulties in a declining industry."
    },
    {
        title: "Comparing Companies Using Financial Ratios",
        explanation: "Financial ratios help investors compare the profitability, valuation, debt and efficiency of companies.",
        example: "Comparing the ROE, ROCE and P/E ratios of two banking companies can reveal differences in performance and valuation.",
        insight: "Compare companies from similar industries because business requirements and financial structures differ."
    },
    {
        title: "Management Quality",
        explanation: "Management quality refers to the leadership, decision-making, transparency and execution ability of a company's leaders.",
        example: "An investor may examine management experience, annual reports, corporate governance and past decisions.",
        insight: "Good leadership can influence long-term business performance and shareholder confidence."
    },
    {
        title: "Competitive Advantage (Economic Moat)",
        explanation: "An economic moat is a lasting advantage that helps a company protect its position against competitors.",
        example: "A strong brand, patents, customer loyalty or lower production costs can create competitive advantages.",
        insight: "A strong moat may help a company maintain profitability over time."
    },
    {
        title: "Understanding Company Valuation",
        explanation: "Company valuation estimates what a business or its shares may be worth based on financial performance and future expectations.",
        example: "Investors may use P/E, P/B, discounted cash flow and other valuation methods to estimate value.",
        insight: "A good company is not automatically a good investment at every price."
    },
    {
        title: "Red Flags in a Company",
        explanation: "Red flags are warning signs that may indicate financial weakness, poor management or business risks.",
        example: "Repeated losses, rising debt, falling cash flow and unexplained changes in financial statements may require investigation.",
        insight: "Identifying warning signs helps investors avoid decisions based only on popularity or hype."
    }
],
"Technical Analysis": [
    {
        title: "What is Technical Analysis?",
        explanation: "Technical analysis studies historical price movements and trading volume to identify possible future market trends.",
        example: "A trader studies a stock's previous price chart to identify a possible upward trend.",
        insight: "It helps traders analyse market behaviour, but cannot predict prices with certainty."
    },
    {
        title: "Understanding Price Charts",
        explanation: "Price charts visually represent how the price of a security changes over time.",
        example: "A daily chart displays the opening, closing, highest and lowest prices for each trading day.",
        insight: "Charts help identify trends, patterns and important price levels."
    },
    {
        title: "Line Charts",
        explanation: "A line chart connects closing prices over a selected period.",
        example: "Connecting the daily closing prices of a stock creates a line showing its price movement.",
        insight: "Line charts are simple and useful for understanding general price trends."
    },
    {
        title: "Bar Charts",
        explanation: "Bar charts display opening, closing, highest and lowest prices using vertical bars.",
        example: "A daily price bar shows the highest and lowest price reached during that session.",
        insight: "They provide more price information than a basic line chart."
    },
    {
        title: "Candlestick Charts",
        explanation: "Candlestick charts represent price movements through candles showing open, high, low and close.",
        example: "A green candle generally indicates that the closing price was higher than the opening price.",
        insight: "Candlestick charts help traders understand price behaviour and market sentiment."
    },
    {
        title: "Bullish and Bearish Candles",
        explanation: "Bullish candles indicate upward price movement, while bearish candles indicate downward price movement.",
        example: "A candle closing at ₹120 after opening at ₹110 is bullish.",
        insight: "A single candle should not be used alone to make a trading decision."
    },
    {
        title: "Candlestick Patterns",
        explanation: "Candlestick patterns are formations that traders study to identify possible changes in market direction.",
        example: "Hammer, Doji, Engulfing and Shooting Star are commonly studied patterns.",
        insight: "Patterns provide possible signals, not guaranteed predictions."
    },
    {
        title: "Doji Pattern",
        explanation: "A Doji forms when the opening and closing prices are very close.",
        example: "A stock opens at ₹100 and closes near ₹100 after moving both upward and downward.",
        insight: "It can indicate indecision between buyers and sellers."
    },
    {
        title: "Hammer and Shooting Star",
        explanation: "A Hammer has a small body and a long lower shadow, while a Shooting Star has a small body and a long upper shadow.",
        example: "A Hammer appearing after a decline may suggest that buyers are becoming active.",
        insight: "Their significance depends on market context and confirmation."
    },
    {
        title: "Understanding Market Trends",
        explanation: "A trend represents the general direction in which prices move.",
        example: "A series of higher highs and higher lows indicates an uptrend.",
        insight: "Identifying trends helps traders understand the broader market direction."
    },
    {
        title: "Support and Resistance",
        explanation: "Support is a price area where buying interest may emerge. Resistance is an area where selling pressure may increase.",
        example: "A stock repeatedly bouncing near ₹500 may have support around that level.",
        insight: "These levels are zones rather than guaranteed turning points."
    },
    {
        title: "Trendlines",
        explanation: "Trendlines are lines drawn across important price points to represent the direction of a trend.",
        example: "Connecting successive higher lows creates an upward trendline.",
        insight: "Trendlines help traders visualise possible support and resistance."
    },
    {
        title: "Moving Averages",
        explanation: "Moving averages calculate the average price over a selected number of periods.",
        example: "A 50-day moving average calculates the average closing price over the previous 50 trading days.",
        insight: "They help smooth price fluctuations and identify trends."
    },
    {
        title: "Simple Moving Average (SMA)",
        explanation: "SMA calculates the arithmetic average of prices over a selected period.",
        example: "The average of closing prices of the last 5 days gives a 5-day SMA.",
        insight: "It gives equal weight to every price in the selected period."
    },
    {
        title: "Exponential Moving Average (EMA)",
        explanation: "EMA is a moving average that gives greater weight to recent prices.",
        example: "A 20-day EMA responds more quickly to recent price changes than a 20-day SMA.",
        insight: "Traders use it to study short-term trends and momentum."
    },
    {
        title: "Relative Strength Index (RSI)",
        explanation: "RSI is a momentum indicator that measures the speed and magnitude of recent price changes on a scale of 0 to 100.",
        example: "An RSI above 70 is traditionally considered overbought, while below 30 is considered oversold.",
        insight: "These levels are not automatic buy or sell signals."
    },
    {
        title: "MACD Indicator",
        explanation: "Moving Average Convergence Divergence is a momentum indicator that studies the relationship between two exponential moving averages.",
        example: "Traders observe MACD and signal-line crossovers to identify possible momentum changes.",
        insight: "It can help identify trends and momentum but may produce false signals."
    },
    {
        title: "Bollinger Bands",
        explanation: "Bollinger Bands consist of a moving average and two bands based on standard deviation.",
        example: "When price moves close to the upper band, traders examine whether the market is experiencing strong momentum.",
        insight: "The bands help study volatility, but touching a band does not guarantee a reversal."
    },
    {
        title: "Trading Volume and Breakouts",
        explanation: "Trading volume represents the number of shares traded. A breakout occurs when price moves beyond an important support or resistance area.",
        example: "A stock moving above ₹500 with unusually high trading volume may indicate a possible bullish breakout.",
        insight: "Volume can help assess breakout strength, but false breakouts are possible."
    }
],
"Derivatives": [
    {
        title: "What are Derivatives?",
        explanation: "Derivatives are financial contracts whose value is derived from an underlying asset such as stocks, indices, currencies or commodities.",
        example: "An option contract on NIFTY derives its value from the NIFTY index.",
        insight: "Derivatives are used for hedging, speculation and managing financial exposure."
    },
    {
        title: "Underlying Assets",
        explanation: "An underlying asset is the financial instrument or commodity on which a derivative contract is based.",
        example: "NIFTY 50 can be the underlying index for a NIFTY options contract.",
        insight: "Changes in the underlying asset influence the derivative's value."
    },
    {
        title: "What are Futures?",
        explanation: "A futures contract is an agreement to buy or sell an underlying asset at a predetermined price on a specified future date.",
        example: "A trader enters a futures contract based on an index, expecting its price to increase.",
        insight: "Futures involve obligations and can generate substantial losses."
    },
    {
        title: "What are Options?",
        explanation: "An option gives the buyer the right, but not the obligation, to buy or sell an underlying asset under specified contract terms.",
        example: "A call option gives its buyer the right to purchase the underlying asset at the strike price.",
        insight: "Option buyers pay a premium, while option sellers take on contractual obligations."
    },
    {
        title: "Call Options",
        explanation: "A call option gives the buyer the right to buy an underlying asset at a specified strike price.",
        example: "A trader buys a call option because they expect the underlying index to rise.",
        insight: "Call buyers generally benefit when the underlying price rises sufficiently relative to the premium paid."
    },
    {
        title: "Put Options",
        explanation: "A put option gives the buyer the right to sell an underlying asset at a specified strike price.",
        example: "An investor buys a put option to protect against a possible decline in a stock.",
        insight: "Put options can be used for bearish strategies and portfolio protection."
    },
    {
        title: "Strike Price",
        explanation: "The strike price is the predetermined price at which an option can be exercised.",
        example: "A NIFTY call option with a strike price of 25,000 has 25,000 as its strike price.",
        insight: "The relationship between the strike price and underlying price influences an option's value."
    },
    {
        title: "Option Premium",
        explanation: "The premium is the price paid by an option buyer to purchase an option contract.",
        example: "If an option premium is ₹100 per unit and the contract size is 50 units, the total premium is ₹5,000.",
        insight: "The buyer's maximum loss on a purchased option is generally the premium paid, excluding charges."
    },
    {
        title: "Expiry Date",
        explanation: "The expiry date is the date on which a derivative contract expires according to its contract specifications.",
        example: "An index option contract has a specified expiry date after which it is no longer valid.",
        insight: "Time remaining until expiry affects option value."
    },
    {
        title: "Lot Size",
        explanation: "Lot size is the fixed quantity of underlying units represented by a derivative contract.",
        example: "If a contract has 50 units, one lot represents 50 units of the underlying.",
        insight: "Lot size determines the exposure and monetary value of a contract."
    },
    {
        title: "In the Money, At the Money and Out of the Money",
        explanation: "These terms describe an option's relationship between its strike price and the current underlying price.",
        example: "A call option is in the money when the underlying price is above its strike price.",
        insight: "Moneyness helps traders understand an option's intrinsic value."
    },
    {
        title: "Option Greeks",
        explanation: "Option Greeks measure how an option's price may respond to changes in different factors.",
        example: "Delta estimates how much an option price may change when the underlying price changes.",
        insight: "Greeks help traders understand and manage options risk."
    },
    {
        title: "Delta",
        explanation: "Delta estimates the sensitivity of an option's price to a change in the underlying asset's price.",
        example: "A call option with a delta of 0.50 may increase approximately ₹0.50 when the underlying rises ₹1, all else equal.",
        insight: "Delta also provides an approximate indication of how an option responds to price movements."
    },
    {
        title: "Theta and Time Decay",
        explanation: "Theta measures how an option's value may decrease as time passes, assuming other factors remain unchanged.",
        example: "An option may lose time value as it approaches expiry.",
        insight: "Time decay is particularly important for option buyers."
    },
    {
        title: "Implied Volatility (IV)",
        explanation: "Implied volatility represents the market's expectation of future price fluctuations reflected in option prices.",
        example: "Options may become more expensive when traders expect greater market uncertainty.",
        insight: "Higher implied volatility can increase option premiums, but it does not predict market direction."
    },
    {
        title: "Hedging with Derivatives",
        explanation: "Hedging uses financial instruments to reduce the risk of an existing investment or exposure.",
        example: "An investor holding shares may purchase a put option to protect against a potential decline.",
        insight: "Hedging reduces selected risks but may involve costs and other limitations."
    }
],
"Risk Management": [
    {
        title: "What is Investment Risk?",
        explanation: "Investment risk is the possibility that actual returns may differ from expected returns, including the possibility of losing money.",
        example: "Buying a share at ₹500 and seeing it fall to ₹400 creates an unrealised loss.",
        insight: "Understanding risk is essential before investing or trading."
    },
    {
        title: "Types of Investment Risks",
        explanation: "Investment risks include market risk, credit risk, liquidity risk, inflation risk and business risk.",
        example: "A company facing financial difficulties may experience business and credit-related risks.",
        insight: "Different investments are exposed to different types of risks."
    },
    {
        title: "Risk and Return Relationship",
        explanation: "Risk and return describe the relationship between the uncertainty of an investment and its potential rewards.",
        example: "Equities generally have greater price volatility than fixed deposits.",
        insight: "Higher potential returns usually involve higher risk, but taking more risk does not guarantee better returns."
    },
    {
        title: "Diversification",
        explanation: "Diversification means spreading investments across different assets, companies or sectors.",
        example: "An investor distributes money across banking, technology, healthcare and government securities.",
        insight: "Diversification can reduce the impact of poor performance in a single investment."
    },
    {
        title: "Asset Allocation",
        explanation: "Asset allocation is the process of dividing an investment portfolio among different asset classes.",
        example: "A portfolio may contain equities, bonds, gold and cash.",
        insight: "Allocation should reflect financial goals, time horizon and risk tolerance."
    },
    {
        title: "Risk Tolerance",
        explanation: "Risk tolerance is an investor's ability and willingness to handle fluctuations or losses.",
        example: "An investor with a long investment horizon may be comfortable with greater equity exposure than someone needing money soon.",
        insight: "Investment choices should match personal financial circumstances."
    },
    {
        title: "Stop-Loss Orders",
        explanation: "A stop-loss order is designed to trigger an exit when a specified price condition is reached.",
        example: "A trader buys a stock at ₹500 and sets a stop-loss trigger at ₹480.",
        insight: "Stop-loss orders can help control losses, but execution price may differ during volatile markets."
    },
    {
        title: "Position Sizing",
        explanation: "Position sizing determines how much money or how many units to allocate to a particular trade.",
        example: "A trader with ₹50,000 capital decides to risk only ₹500 on one trade.",
        insight: "Appropriate position sizing helps prevent a single trade from damaging the entire portfolio."
    },
    {
        title: "Risk-to-Reward Ratio",
        explanation: "The risk-to-reward ratio compares the potential loss of a trade with its potential profit.",
        example: "Risking ₹100 to target ₹300 gives a risk-to-reward ratio of 1:3.",
        insight: "A favourable ratio does not guarantee success; win rate and costs also matter."
    },
    {
        title: "Portfolio Management",
        explanation: "Portfolio management involves selecting, monitoring and adjusting investments to meet financial objectives.",
        example: "An investor reviews asset allocation and investment performance periodically.",
        insight: "A portfolio should be managed according to goals rather than short-term market excitement."
    },
    {
        title: "Liquidity Risk",
        explanation: "Liquidity risk is the possibility that an investment cannot be sold quickly at a fair price.",
        example: "A thinly traded stock may have few buyers when an investor wants to sell.",
        insight: "Liquidity is important when selecting investments and planning withdrawals."
    },
    {
        title: "Market Volatility",
        explanation: "Volatility measures the degree to which prices fluctuate over time.",
        example: "A stock that frequently moves up and down by large percentages is highly volatile.",
        insight: "Volatility represents uncertainty, not necessarily permanent loss."
    },
    {
        title: "Drawdown",
        explanation: "Drawdown measures the decline in portfolio value from a previous peak to a subsequent low.",
        example: "A portfolio falling from ₹1 lakh to ₹80,000 experiences a 20% drawdown.",
        insight: "Monitoring drawdowns helps investors understand portfolio losses."
    },
    {
        title: "Rebalancing a Portfolio",
        explanation: "Rebalancing means adjusting investments to bring a portfolio back to its intended asset allocation.",
        example: "If equities grow beyond their planned allocation, an investor may reduce equity exposure and adjust other assets.",
        insight: "Rebalancing helps maintain the intended level of portfolio risk."
    }
],
"Trading Psychology": [
    {
        title: "What is Trading Psychology?",
        explanation: "Trading psychology studies how emotions and mental behaviour influence trading decisions.",
        example: "A trader may exit a profitable position too early because of fear.",
        insight: "Emotional discipline is an important part of consistent decision-making."
    },
    {
        title: "Fear in Trading",
        explanation: "Fear can cause traders to hesitate, exit positions prematurely or avoid opportunities.",
        example: "A trader sells a stock immediately after a small decline despite having a planned strategy.",
        insight: "Following a well-defined plan can help reduce emotional decisions."
    },
    {
        title: "Greed in Trading",
        explanation: "Greed occurs when the desire for greater profits leads to excessive risk-taking.",
        example: "A trader continues holding a profitable position without a plan, hoping for unlimited gains.",
        insight: "Profit targets and risk limits help maintain discipline."
    },
    {
        title: "FOMO (Fear of Missing Out)",
        explanation: "FOMO is the fear of missing a profitable opportunity, often leading to impulsive decisions.",
        example: "A person buys a stock only because its price is rapidly increasing and everyone is discussing it.",
        insight: "Every market opportunity does not need to be traded."
    },
    {
        title: "Overtrading",
        explanation: "Overtrading means placing too many trades without sufficient analysis or a clear strategy.",
        example: "A trader repeatedly enters positions to recover losses.",
        insight: "Quality of decisions matters more than the number of trades."
    },
    {
        title: "Revenge Trading",
        explanation: "Revenge trading occurs when a trader takes impulsive trades to recover previous losses.",
        example: "After losing ₹1,000, a trader immediately takes a much larger position to recover it.",
        insight: "Accepting losses and following risk limits is essential."
    },
    {
        title: "Confirmation Bias",
        explanation: "Confirmation bias is the tendency to search for information that supports existing beliefs while ignoring opposing evidence.",
        example: "An investor reads only positive news about a company they already own.",
        insight: "Considering both positive and negative evidence improves decision quality."
    },
    {
        title: "Loss Aversion",
        explanation: "Loss aversion describes the tendency to feel losses more strongly than equivalent gains.",
        example: "An investor refuses to sell a declining stock because accepting the loss feels uncomfortable.",
        insight: "Decisions should be based on current facts and future prospects rather than emotional attachment."
    },
    {
        title: "Herd Mentality",
        explanation: "Herd mentality occurs when people follow the actions of others instead of making independent decisions.",
        example: "An investor purchases a popular stock simply because many people are buying it.",
        insight: "Independent research helps avoid decisions driven by crowd behaviour."
    },
    {
        title: "Trading Discipline",
        explanation: "Trading discipline means consistently following a planned strategy and risk-management rules.",
        example: "A trader follows predetermined entry, exit and stop-loss conditions.",
        insight: "Discipline helps reduce impulsive behaviour."
    },
    {
        title: "Trading Journal",
        explanation: "A trading journal records trades, reasons for entry and exit, results and lessons learned.",
        example: "A trader records why a position was entered and whether the original plan was followed.",
        insight: "Reviewing past decisions helps identify repeated mistakes."
    },
    {
        title: "Building a Trading Plan",
        explanation: "A trading plan defines the strategy, entry conditions, exit conditions, position size and acceptable risk.",
        example: "A trader decides to enter only after a breakout confirmation and exits if the planned stop-loss is triggered.",
        insight: "A written plan creates structure and reduces random decisions."
    }
],
"Economy & Financial News": [
    {
        title: "What is an Economy?",
        explanation: "An economy is a system through which goods and services are produced, distributed and consumed.",
        example: "Businesses, consumers, workers and governments all participate in India's economy.",
        insight: "Economic conditions influence businesses, employment, incomes and financial markets."
    },
    {
        title: "Gross Domestic Product (GDP)",
        explanation: "GDP measures the total monetary value of final goods and services produced within a country's borders during a specific period.",
        example: "India's quarterly GDP growth indicates how much economic output has changed compared with the corresponding previous period.",
        insight: "GDP helps measure economic growth, but it does not describe every aspect of living standards."
    },
    {
        title: "Inflation",
        explanation: "Inflation is the general increase in prices of goods and services over time.",
        example: "If a product costs ₹100 and its price increases to ₹110, its price has increased by 10%.",
        insight: "Inflation reduces purchasing power when income does not grow at the same rate."
    },
    {
        title: "Consumer Price Index (CPI)",
        explanation: "CPI measures changes in the prices of a selected basket of goods and services commonly purchased by households.",
        example: "Food, housing, clothing and transportation contribute to consumer price measurement.",
        insight: "CPI is an important indicator of retail inflation."
    },
    {
        title: "Wholesale Price Index (WPI)",
        explanation: "WPI measures changes in prices of goods at the wholesale level.",
        example: "Changes in wholesale prices of manufactured products and commodities influence WPI.",
        insight: "It helps monitor price movements before goods reach final consumers."
    },
    {
        title: "Interest Rates",
        explanation: "Interest rates represent the cost of borrowing money or the return earned on lending and deposits.",
        example: "A bank loan becomes more expensive when its applicable interest rate increases.",
        insight: "Interest rates influence borrowing, spending, savings and investment decisions."
    },
    {
        title: "Reserve Bank of India (RBI)",
        explanation: "RBI is India's central bank and is responsible for monetary policy and important financial-system functions.",
        example: "RBI announces policy decisions that influence interest rates and liquidity conditions.",
        insight: "RBI decisions can affect borrowing costs, inflation and financial markets."
    },
    {
        title: "Monetary Policy",
        explanation: "Monetary policy refers to actions taken by a central bank to influence money supply, liquidity and interest rates.",
        example: "RBI may change its policy rate to influence inflation and economic activity.",
        insight: "Monetary policy affects businesses, consumers and investors."
    },
    {
        title: "Fiscal Policy",
        explanation: "Fiscal policy involves government decisions about taxation, public spending and borrowing.",
        example: "A government may increase infrastructure spending to support economic activity.",
        insight: "Fiscal policy can influence growth, employment and government finances."
    },
    {
        title: "Repo Rate",
        explanation: "The repo rate is the rate at which RBI lends short-term funds to eligible banks against securities under the repo framework.",
        example: "A change in the repo rate can influence lending and deposit rates in the banking system.",
        insight: "Repo-rate decisions are closely watched by financial markets."
    },
    {
        title: "Unemployment",
        explanation: "Unemployment occurs when people who are willing and able to work cannot find employment.",
        example: "An increase in unemployment may reduce household spending and economic demand.",
        insight: "Employment data provides clues about economic health."
    },
    {
        title: "Currency Exchange Rates",
        explanation: "An exchange rate represents the value of one currency in terms of another currency.",
        example: "The USD/INR exchange rate indicates how many Indian rupees are required to purchase one US dollar.",
        insight: "Currency movements influence imports, exports, foreign investments and international business."
    },
    {
        title: "Global Markets",
        explanation: "Global markets include financial markets across different countries that influence one another through trade, investment and economic developments.",
        example: "A major decline in US markets may influence investor sentiment in Indian markets.",
        insight: "International developments can affect domestic market behaviour."
    },
    {
        title: "Geopolitical Events and Markets",
        explanation: "Geopolitical events include wars, international conflicts, trade restrictions and political developments that may influence financial markets.",
        example: "Supply disruptions caused by international conflicts may increase commodity prices.",
        insight: "Investors monitor geopolitical developments because they can create uncertainty and volatility."
    }
],
"Taxes & Regulations": [
    {
        title: "What is SEBI?",
        explanation: "The Securities and Exchange Board of India regulates India's securities market and works to protect investors.",
        example: "SEBI establishes regulations for stock exchanges, brokers and other market participants.",
        insight: "SEBI promotes transparency and fair practices in the securities market."
    },
    {
        title: "Role of Stock Exchanges",
        explanation: "Stock exchanges provide organised platforms where securities can be traded under established rules.",
        example: "NSE and BSE provide electronic trading platforms for listed securities.",
        insight: "They support transparent price discovery and market functioning."
    },
    {
        title: "Who is a Stockbroker?",
        explanation: "A stockbroker is a registered intermediary that facilitates buying and selling securities for clients.",
        example: "An investor places a share purchase order through a stockbroker's trading platform.",
        insight: "Investors should verify broker registration and understand applicable charges."
    },
    {
        title: "Demat and Trading Accounts",
        explanation: "A trading account is used to place market orders, while a Demat account holds securities electronically.",
        example: "An investor uses a trading account to buy shares and receives eligible shares in the linked Demat account.",
        insight: "Both accounts serve different but connected purposes."
    },
    {
        title: "What is STT?",
        explanation: "Securities Transaction Tax is a tax charged on specified transactions in securities carried out through recognised exchanges.",
        example: "A taxable equity transaction may attract STT according to the applicable rules.",
        insight: "STT is separate from brokerage and other transaction charges."
    },
    {
        title: "Capital Gains Tax",
        explanation: "Capital gains tax applies to profits earned from transferring capital assets, subject to applicable tax rules.",
        example: "Selling an investment for more than its purchase cost may create a taxable capital gain.",
        insight: "Tax treatment depends on asset type, holding period and applicable provisions."
    },
    {
        title: "Short-Term Capital Gains (STCG)",
        explanation: "STCG refers to gains from the transfer of capital assets held for a period classified as short-term under tax law.",
        example: "Profit from selling listed equity shares within the applicable short-term holding period may be classified as STCG.",
        insight: "The applicable tax rate depends on the asset and relevant tax provisions."
    },
    {
        title: "Long-Term Capital Gains (LTCG)",
        explanation: "LTCG refers to gains from the transfer of capital assets held beyond the applicable long-term classification period.",
        example: "Selling qualifying equity investments after the required holding period may generate LTCG.",
        insight: "Long-term classification and tax rates depend on the asset category and current tax law."
    },
    {
        title: "Brokerage and Transaction Charges",
        explanation: "Brokerage is the fee charged by a broker, while transaction costs include other applicable exchange and regulatory charges.",
        example: "A trade may involve brokerage, exchange transaction charges, GST and STT.",
        insight: "Always calculate total costs when evaluating investment or trading returns."
    },
    {
        title: "GST in Financial Transactions",
        explanation: "Goods and Services Tax may apply to specified financial services and charges.",
        example: "GST may be charged on brokerage and certain service fees.",
        insight: "GST treatment depends on the nature of the service and applicable rules."
    },
    {
        title: "Investor Protection",
        explanation: "Investor protection involves safeguards designed to reduce fraud, unfair practices and misuse of investor funds.",
        example: "Investors should use registered intermediaries and verify official communication.",
        insight: "Understanding investor rights helps people participate more safely in financial markets."
    },
    {
        title: "KYC Requirements",
        explanation: "Know Your Customer is a verification process used by financial institutions and intermediaries to establish customer identity.",
        example: "PAN and other permitted documents may be required when opening an investment account.",
        insight: "KYC supports regulatory compliance and helps prevent misuse of financial services."
    },
    {
        title: "Insider Trading",
        explanation: "Insider trading involves trading securities while in possession of unpublished price-sensitive information, in violation of applicable securities laws.",
        example: "A person trading shares using confidential financial results before public disclosure may violate insider-trading regulations.",
        insight: "Securities regulations restrict misuse of confidential information."
    },
    {
        title: "Investment Scams and Fraud",
        explanation: "Investment fraud involves misleading people into putting money into false or deceptive schemes.",
        example: "A scheme promising guaranteed unusually high stock market returns may be a warning sign.",
        insight: "Verify registrations, avoid sharing OTPs and passwords, and never trust guaranteed-return claims."
    }
],
"Financial Tools": [
    {
        title: "What are Financial Tools?",
        explanation: "Financial tools are calculators and analytical resources that help people plan, compare and evaluate financial decisions.",
        example: "An investor uses a compound interest calculator to estimate future investment value.",
        insight: "Tools simplify calculations but their results depend on the assumptions entered."
    },
    {
        title: "Simple Interest Calculator",
        explanation: "Simple interest is calculated only on the original principal amount.",
        example: "₹10,000 invested at 5% simple annual interest earns ₹500 in one year.",
        insight: "Simple interest is useful for understanding basic borrowing and lending calculations."
    },
    {
        title: "Compound Interest Calculator",
        explanation: "Compound interest is calculated on the principal and previously accumulated interest.",
        example: "₹10,000 invested at 10% annually becomes ₹12,100 after two years with annual compounding.",
        insight: "Compounding can increase wealth over long periods."
    },
    {
        title: "SIP Calculator",
        explanation: "An SIP calculator estimates the future value of regular investments made at fixed intervals.",
        example: "An investor enters a monthly SIP amount, expected annual return and investment duration.",
        insight: "SIP returns are market-linked and calculator results are estimates, not guarantees."
    },
    {
        title: "Lump Sum Investment Calculator",
        explanation: "A lump sum calculator estimates the future value of a one-time investment.",
        example: "An investor enters ₹50,000, an assumed annual return and a five-year period.",
        insight: "It helps compare potential outcomes under different return assumptions."
    },
    {
        title: "CAGR Calculator",
        explanation: "Compound Annual Growth Rate measures the annualised growth rate of an investment over a period.",
        example: "An investment growing from ₹10,000 to ₹20,000 over five years has a CAGR of approximately 14.87%.",
        insight: "CAGR smooths growth into an annual rate but does not show fluctuations along the way."
    },
    {
        title: "Stock Return Calculator",
        explanation: "A stock return calculator estimates profit or loss based on purchase price, selling price and quantity.",
        example: "Buying 10 shares at ₹100 and selling at ₹120 produces a gross profit of ₹200.",
        insight: "Actual returns should also account for taxes and transaction charges."
    },
    {
        title: "Dividend Yield Calculator",
        explanation: "A dividend yield calculator measures annual dividend per share relative to the current share price.",
        example: "An annual dividend of ₹5 on a share priced at ₹100 gives a dividend yield of 5%.",
        insight: "Dividend yield changes with the share price and dividends are not guaranteed."
    },
    {
        title: "P/E Ratio Calculator",
        explanation: "A P/E calculator divides the market price per share by earnings per share.",
        example: "A share priced at ₹300 with EPS of ₹15 has a P/E ratio of 20.",
        insight: "Compare P/E ratios with similar businesses and growth expectations."
    },
    {
        title: "Portfolio Allocation Calculator",
        explanation: "A portfolio allocation calculator shows how investments are distributed across different assets.",
        example: "A ₹1 lakh portfolio containing ₹60,000 in equity and ₹40,000 in bonds has a 60:40 allocation.",
        insight: "It helps investors monitor diversification and portfolio balance."
    },
    {
        title: "Risk-to-Reward Calculator",
        explanation: "This calculator compares the potential loss with the potential profit of a proposed trade.",
        example: "An entry at ₹100, stop-loss at ₹95 and target at ₹115 gives a risk-to-reward ratio of 1:3.",
        insight: "It helps evaluate trade setups before entering a position."
    },
    {
        title: "Company Comparison Tool",
        explanation: "A company comparison tool allows investors to examine financial and business metrics of multiple companies.",
        example: "Compare two companies using revenue growth, ROE, ROCE, debt-to-equity and P/E ratios.",
        insight: "Comparisons are most meaningful between companies operating in similar industries."
    }
],
"Financial Dictionary": [
    {
        title: "Asset",
        explanation: "Anything of economic value owned by an individual or organisation.",
        example: "Stocks, bonds, property and cash are examples of assets.",
        insight: "Assets can generate income or provide future economic benefits."
    },
    {
        title: "Bear Market",
        explanation: "A market condition characterised by a significant and sustained decline in prices.",
        example: "A broad market index falling substantially over an extended period may be described as a bear market.",
        insight: "Bear markets can create losses but also change investment opportunities."
    },
    {
        title: "Bull Market",
        explanation: "A market condition characterised by rising prices and generally positive investor sentiment.",
        example: "A stock index experiencing a sustained upward movement may be in a bull market.",
        insight: "Bull markets are often associated with optimism and stronger demand."
    },
    {
        title: "Capital",
        explanation: "Money or financial resources used for investment and business activities.",
        example: "A company uses capital to purchase machinery and expand operations.",
        insight: "Capital supports business growth and investment."
    },
    {
        title: "Dividend",
        explanation: "A distribution of a company's profits or reserves to eligible shareholders, subject to applicable rules.",
        example: "A company announces a dividend of ₹5 per share.",
        insight: "Dividends are not guaranteed and depend on company decisions."
    },
    {
        title: "Equity",
        explanation: "Equity represents ownership interest in a company after considering its liabilities.",
        example: "Buying company shares gives an investor an equity ownership interest.",
        insight: "Equity investors participate in business gains and bear investment risks."
    },
    {
        title: "Face Value",
        explanation: "Face value is the nominal value assigned to a company's share.",
        example: "A company may have a share face value of ₹10 even when its market price is ₹500.",
        insight: "Face value is different from market price."
    },
    {
        title: "GDP",
        explanation: "Gross Domestic Product measures the value of final goods and services produced within a country during a period.",
        example: "India's annual GDP measures its economic output over the year.",
        insight: "GDP is a key indicator of economic activity."
    },
    {
        title: "Hedge",
        explanation: "A hedge is an investment or transaction used to reduce exposure to a particular financial risk.",
        example: "An investor buys a put option to protect an existing stock holding.",
        insight: "Hedging reduces selected risks but may involve costs."
    },
    {
        title: "IPO",
        explanation: "An Initial Public Offering is the process through which a private company offers shares to the public for the first time.",
        example: "A company launches an IPO to raise capital from public investors.",
        insight: "IPO investments carry risks and require proper evaluation."
    },
    {
        title: "Liquidity",
        explanation: "Liquidity describes how easily an asset can be converted into cash without significantly affecting its price.",
        example: "Shares of heavily traded companies generally have higher liquidity than thinly traded shares.",
        insight: "Liquidity is important when entering and exiting investments."
    },
    {
        title: "Market Capitalisation",
        explanation: "Market capitalisation is the total market value of a company's outstanding shares.",
        example: "A company with 10 crore shares priced at ₹100 has a market capitalisation of ₹1,000 crore.",
        insight: "It helps classify companies by market size."
    },
    {
        title: "NIFTY 50",
        explanation: "NIFTY 50 is a benchmark stock market index representing 50 selected companies listed on NSE.",
        example: "Investors use NIFTY 50 to understand the performance of a major segment of the Indian equity market.",
        insight: "It is widely used as a market benchmark."
    },
    {
        title: "Order Book",
        explanation: "An order book displays buy and sell orders available for a security at different prices.",
        example: "A trader examines available buyers and sellers before placing an order.",
        insight: "Order-book information helps understand market depth."
    },
    {
        title: "Portfolio",
        explanation: "A portfolio is a collection of investments owned by an individual or institution.",
        example: "A portfolio may contain shares, mutual funds, bonds and gold.",
        insight: "Portfolio management helps organise investments around financial goals."
    },
    {
        title: "Quarterly Results",
        explanation: "Quarterly results are financial reports that show a company's performance over a three-month period.",
        example: "A company reports its revenue, expenses and profit for the September quarter.",
        insight: "Investors use quarterly results to monitor business performance."
    },
    {
        title: "Return on Equity (ROE)",
        explanation: "ROE measures how efficiently a company generates profit from shareholders' equity.",
        example: "A company earning ₹20 lakh on ₹1 crore equity has an ROE of 20%.",
        insight: "It helps evaluate profitability relative to shareholder funds."
    },
    {
        title: "SENSEX",
        explanation: "SENSEX is a benchmark stock market index of BSE representing 30 selected companies.",
        example: "Investors observe SENSEX movements to understand the performance of a major segment of the Indian market.",
        insight: "It is one of India's widely followed stock market indices."
    },
    {
        title: "Volatility",
        explanation: "Volatility describes the extent of price fluctuations in a financial asset.",
        example: "A stock that experiences large daily price changes is considered more volatile.",
        insight: "Higher volatility generally means greater price uncertainty."
    },
    {
        title: "Yield",
        explanation: "Yield measures the income generated by an investment relative to its price or invested amount.",
        example: "A bond paying ₹500 annually on an investment of ₹10,000 has a simple annual income yield of 5%.",
        insight: "Yield helps investors compare income-generating investments."
    }
]
};
// Open topic content
let currentConceptIndex = 0;
let currentConcepts = [];
let currentTopicTitle = "";
function showConcept(index) {
    currentConceptIndex = index;

    const concept = currentConcepts[index];

    const sidebar = currentConcepts.map((item, i) => `
        <button class="concept-link ${i === index ? 'active' : ''}"
                onclick="showConcept(${i})">
            ${i === index ? '●' : '○'} ${item.title}
        </button>
    `).join("");

    document.getElementById("topicDetails").innerHTML = `
        <div class="studio-header">
    <div>
        <h2>📈 ${currentTopicTitle}</h2>
        <p>Explore ${currentTopicTitle} — Concept ${index + 1} of ${currentConcepts.length}</p>
        </div>
    <span>${String(index + 1).padStart(2, '0')} / ${String(currentConcepts.length).padStart(2, '0')}</span>
    </div>

        <div class="studio-layout">
            <aside class="concept-sidebar">
                <h3>EXPLORE CONCEPTS</h3>
                ${sidebar}
            </aside>

            <main class="concept-display">
                <h2>${concept.title}</h2>

                <div class="concept-box">
                    <h3>UNDERSTAND</h3>
                    <p>${concept.explanation}</p>
                </div>

                <div class="concept-box example-box">
                    <h3>💡 REAL-WORLD EXAMPLE</h3>
                    <p>${concept.example}</p>
                </div>

                <div class="concept-box">
                    <h3>🔍 WHY IT MATTERS</h3>
                    <p>${concept.insight}</p>
                </div>

            <div class="studio-navigation">
         <button onclick="previousConcept()"
            ${index === 0 && topics.findIndex(t => t.title === currentTopicTitle) === 0 ? 'disabled' : ''}>
            ← Previous  
        </button>

            <button onclick="nextConcept()"
            ${index === currentConcepts.length - 1 && topics.findIndex(t => t.title === currentTopicTitle) === topics.length - 1 ? 'disabled' : ''}>
            Next →
        </button>
    </div>
            </main>
        </div>

        <div class="studio-progress">
            <p>YOUR LEARNING PROGRESS</p>
            <span>${index + 1} / ${currentConcepts.length}</span>
            <div class="progress-track">
                <div style="width:${((index + 1) / currentConcepts.length) * 100}%"></div>
            </div>
        </div>
    `;
}
function nextConcept() {
    if (currentConceptIndex < currentConcepts.length - 1) {
        showConcept(currentConceptIndex + 1);
    } else {
        let moduleIndex = topics.findIndex(
            t => t.title === currentTopicTitle
        );

        if (moduleIndex < topics.length - 1) {
            currentTopicTitle = topics[moduleIndex + 1].title;
            currentConcepts = topicContentData[currentTopicTitle];
            showConcept(0);
        }
    }
}

function previousConcept() {
    if (currentConceptIndex > 0) {
        showConcept(currentConceptIndex - 1);
    } else {
        let moduleIndex = topics.findIndex(
            t => t.title === currentTopicTitle
        );

        if (moduleIndex > 0) {
            currentTopicTitle = topics[moduleIndex - 1].title;
            currentConcepts = topicContentData[currentTopicTitle];
            showConcept(currentConcepts.length - 1);
        }
    }
}

document.getElementById("topicGrid").addEventListener("click", function(event) {
    const card = event.target.closest(".topic-card");
    if (!card) return;

    event.preventDefault();

    const index = [...document.querySelectorAll(".topic-card")].indexOf(card);
    const topic = topics[index];
    if (!topic) return;

    currentTopicTitle = topic.title;
    currentConcepts = topicContentData[topic.title] || [];
    
    if (!currentConcepts.length) {
        document.getElementById("topicDetails").innerHTML =
            `<h2>${topic.title}</h2><p>Learning content coming soon.</p>`;
    } else {
        showConcept(0);
    }

    document.getElementById("topicContent").style.display = "block";
    document.getElementById("topicContent").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

document.getElementById("closeTopic").addEventListener("click", function() {
    document.getElementById("topicContent").style.display = "none";
});