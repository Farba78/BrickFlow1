/**
 * BrickFlow – Private Real Estate Investing Platform
 * Main Application JavaScript
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

// Calculate portfolio from localStorage transactions and holdings
const calculatePortfolioFromStorage = () => {
  try {
    // Load transactions (purchases, income, expenses)
    const transactions = JSON.parse(localStorage.getItem('brickflow_transactions') || '[]');
    const holdings = JSON.parse(localStorage.getItem('brickflow_user_trades') || '{}');
    
    let totalInvested = 0;
    let totalExpenses = 0;
    let totalIncome = 0;
    let purchaseCount = 0;

    // Calculate totals from transactions
    transactions.forEach(tx => {
      if (tx.flow === 'expense' && tx.category === 'Inwestycja') {
        totalInvested += Math.abs(tx.amount);
        purchaseCount++;
      } else if (tx.flow === 'income') {
        totalIncome += tx.amount;
      } else if (tx.flow === 'expense') {
        totalExpenses += Math.abs(tx.amount);
      }
    });

    // Count unique properties owned
    const propertiesOwned = Object.keys(holdings).length;

    // Calculate current portfolio value (invested + rental income - expenses)
    const currentValue = totalInvested + totalIncome - totalExpenses;
    const capitalGain = totalIncome - totalExpenses;
    const returnPercent = totalInvested > 0 ? ((capitalGain / totalInvested) * 100).toFixed(1) : 0;

    return {
      totalValue: Math.max(0, currentValue),
      investedCapital: totalInvested,
      properties: propertiesOwned,
      rentalIncome12m: totalIncome,
      capitalGain: capitalGain,
      averageYield: propertiesOwned > 0 ? (totalIncome / totalInvested * 100).toFixed(1) : 6.9,
      availableFunds: Math.max(0, totalIncome - totalExpenses - totalInvested * 0.1),
      return: returnPercent
    };
  } catch (err) {
    console.warn('Failed to calculate portfolio from storage', err);
    return null;
  }
};

const AppState = {
  currentNav: 'dashboard',
  chartRange: '6M',
  portfolio: {
    totalValue: 142350,
    investedCapital: 126600,
    properties: 4,
    rentalIncome12m: 8240,
    capitalGain: 7510,
    averageYield: 6.9,
    availableFunds: 4320,
    return: 12.4
  },
  properties: [
    {
      id: 1,
      name: 'Warszawa, Mokotów – 2 pokoje',
      description: 'Najem długoterminowy · stabilny najemca',
      type: 'Mieszkanie · 48 m²',
      yield: 6.4,
      investment: 52800,
      thumbnail: 'property-thumb-1'
    },
    {
      id: 2,
      name: 'Kraków, Podgórze – kawalerka',
      description: 'Najem krótkoterminowy · zarządca operacyjny',
      type: 'Mieszkanie · 32 m²',
      yield: 8.9,
      investment: 31400,
      thumbnail: 'property-thumb-2'
    },
    {
      id: 3,
      name: 'Wrocław, centrum – lokal usługowy',
      description: 'Najem korporacyjny · umowa 5-letnia',
      type: 'Lokal usługowy · 80 m²',
      yield: 7.3,
      investment: 24150,
      thumbnail: 'property-thumb-3'
    }
  ],
  activities: [
    { date: '12.11.2025', operation: 'Dystrybucja czynszu', property: 'Warszawa, Mokotów – 2 pokoje', amount: 420, type: 'positive' },
    { date: '02.11.2025', operation: 'Zakup „cegiełek"', property: 'Gdańsk, Przymorze – 3 pokoje', amount: -2000, type: 'negative' },
    { date: '28.10.2025', operation: 'Reinwestycja zysku', property: 'Kraków, Podgórze – kawalerka', amount: -380, type: 'negative' },
    { date: '15.10.2025', operation: 'Wypłata na konto', property: 'Portfel', amount: -1200, type: 'negative' }
  ],
  chartData: {
    '6M': [
      { period: '6 miesięcy', start: 128900, flows: 4200, end: 142350, return: 6.4 },
      { period: '1 rok', start: 119300, flows: 7300, end: 142350, return: 12.4 },
      { period: '3 lata', start: 96800, flows: 18500, end: 142350, return: 27.0 }
    ],
    '1R': [
      { period: '1 rok', start: 119300, flows: 7300, end: 142350, return: 12.4 },
      { period: '2 lata', start: 107400, flows: 12800, end: 142350, return: 19.8 }
    ],
    '3L': [
      { period: '3 lata', start: 96800, flows: 18500, end: 142350, return: 27.0 }
    ],
    'Całość': [
      { period: 'Od początku', start: 96800, flows: 18500, end: 142350, return: 27.0 }
    ]
  }
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format number as Polish currency
 */
const formatCurrency = (value) => {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0
  }).format(value);
};

/**
 * Format number with percentage
 */
const formatPercent = (value, decimals = 1) => {
  return (value).toFixed(decimals) + '%';
};

/**
 * Add event listener with error handling
 */
const addEventListener = (selector, event, callback) => {
  const elements = document.querySelectorAll(selector);
  if (elements.length === 0) {
    console.warn(`No elements found for selector: ${selector}`);
    return;
  }
  elements.forEach(el => el.addEventListener(event, callback));
};

/**
 * Update text content safely
 */
const updateText = (selector, text) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = text;
};

/**
 * Update HTML safely
 */
const updateHTML = (selector, html) => {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = html;
};

/**
 * Add/remove class
 */
const toggleClass = (selector, className, force) => {
  const elements = document.querySelectorAll(selector);
  elements.forEach(el => el.classList.toggle(className, force));
};

// ============================================================================
// NAVIGATION
// ============================================================================

const Navigation = {
  init() {
    addEventListener('.nav-link', 'click', (e) => {
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => link.classList.remove('nav-link-active'));
      e.target.classList.add('nav-link-active');
      
      AppState.currentNav = e.target.textContent;
      console.log(`Navigated to: ${AppState.currentNav}`);
    });
  }
};

// ============================================================================
// PORTFOLIO SUMMARY
// ============================================================================

const PortfolioSummary = {
  init() {
    this.updatePortfolioFromStorage();
    this.render();
    this.attachPortfolioLink();
    this.listenForUpdates();
  },

  // Sync portfolio data from localStorage
  updatePortfolioFromStorage() {
    const calculated = calculatePortfolioFromStorage();
    if (calculated) {
      AppState.portfolio = {
        ...AppState.portfolio,
        ...calculated
      };
    }
  },

  // Listen for trades and updates
  listenForUpdates() {
    window.addEventListener('brickflow-trade-recorded', () => {
      console.log('Trade recorded, updating portfolio...');
      this.updatePortfolioFromStorage();
      this.render();
    });

    // Also listen for storage changes (cross-tab sync)
    window.addEventListener('storage', (e) => {
      if (e.key === 'brickflow_transactions' || e.key === 'brickflow_user_trades') {
        console.log('Portfolio data updated in another tab');
        this.updatePortfolioFromStorage();
        this.render();
      }
    });
  },

  render() {
    const portfolio = AppState.portfolio;
    
    updateText('.summary-amount', formatCurrency(portfolio.totalValue));
    updateText('.summary-pill-positive', `+${formatPercent(portfolio.return)}`);
    
    // Update metrics
    const metricsData = [
      { dt: 'Zainwestowany kapitał', dd: formatCurrency(portfolio.investedCapital) },
      { dt: 'Liczba nieruchomości', dd: portfolio.properties },
      { dt: 'Zysk z najmu (12 m-cy)', dd: formatCurrency(portfolio.rentalIncome12m) },
      { dt: 'Zysk kapitałowy', dd: formatCurrency(portfolio.capitalGain) },
      { dt: 'Średni yield z najmu', dd: `${formatPercent(portfolio.averageYield)} / rok` },
      { dt: 'Środki dostępne do wypłaty', dd: formatCurrency(portfolio.availableFunds) }
    ];

    const metricsHtml = metricsData.map(metric => `
      <div class="metric">
        <dt>${metric.dt}</dt>
        <dd>${metric.dd}</dd>
      </div>
    `).join('');

    updateHTML('.summary-metrics', metricsHtml);
  },

  attachPortfolioLink() {
    const portfolioAmount = document.querySelector('.summary-amount');
    if (portfolioAmount) {
      portfolioAmount.style.cursor = 'pointer';
      portfolioAmount.style.transition = 'opacity 0.2s ease';
      portfolioAmount.addEventListener('click', () => {
        window.location.href = 'finanse-cashflow.html';
      });
      portfolioAmount.addEventListener('mouseenter', () => {
        portfolioAmount.style.opacity = '0.7';
      });
      portfolioAmount.addEventListener('mouseleave', () => {
        portfolioAmount.style.opacity = '1';
      });
    }
  }
};

// ============================================================================
// PERFORMANCE CHART / TABLE
// ============================================================================

const PerformanceChart = {
  init() {
    this.attachChipListeners();
    this.renderChart(AppState.chartRange);
  },

  attachChipListeners() {
    addEventListener('.chip', 'click', (e) => {
      // Remove active class from all chips
      document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('chip-active');
      });
      
      // Add active class to clicked chip
      e.target.classList.add('chip-active');
      
      // Update state and render
      AppState.chartRange = e.target.textContent;
      this.renderChart(AppState.chartRange);
    });
  },

  renderChart(range) {
    const data = AppState.chartData[range] || [];
    
    const tableHtml = `
      <div class="perf-row perf-row-head">
        <span>Okres</span>
        <span>Wartość na początku</span>
        <span>Wpłaty / wypłaty netto</span>
        <span>Wartość na koniec</span>
        <span>Wynik</span>
      </div>
      ${data.map(row => `
        <div class="perf-row">
          <span>${row.period}</span>
          <span>${formatCurrency(row.start)}</span>
          <span>+ ${formatCurrency(row.flows)}</span>
          <span>${formatCurrency(row.end)}</span>
          <span class="perf-positive">+ ${formatPercent(row.return)}</span>
        </div>
      `).join('')}
    `;

    updateHTML('.performance-table', tableHtml);
  }
};

// ============================================================================
// PROPERTIES LIST
// ============================================================================

const PropertiesList = {
  init() {
    this.render();
  },

  render() {
    const html = AppState.properties.map(prop => `
      <article class="property-row" data-property-id="${prop.id}">
        <div class="property-info">
          <div class="property-thumb ${prop.thumbnail}"></div>
          <div class="property-text">
            <h3>${prop.name}</h3>
            <p>${prop.description}</p>
            <span class="property-tag">${prop.type}</span>
          </div>
        </div>
        <div class="property-yield">
          <span class="property-label">Yield</span>
          <span class="property-value">${formatPercent(prop.yield)} / rok</span>
        </div>
        <div class="property-share">
          <span class="property-label">Twój udział</span>
          <span class="property-value">${formatCurrency(prop.investment)}</span>
        </div>
      </article>
    `).join('');

    updateHTML('.property-list', html);
    this.attachListeners();
  },

  attachListeners() {
    addEventListener('.property-row', 'click', (e) => {
      const propertyRow = e.currentTarget;
      const propertyId = propertyRow.dataset.propertyId;
      const property = AppState.properties.find(p => p.id == propertyId);
      
      if (property) {
        console.log(`Clicked property: ${property.name}`);
        propertyRow.style.opacity = '0.8';
        setTimeout(() => {
          propertyRow.style.opacity = '1';
        }, 300);
      }
    });
  }
};

// ============================================================================
// ACTIVITIES / TRANSACTIONS
// ============================================================================

const Activities = {
  init() {
    this.loadActivitiesFromStorage();
    this.render();
    this.listenForUpdates();
  },

  loadActivitiesFromStorage() {
    try {
      const transactions = JSON.parse(localStorage.getItem('brickflow_transactions') || '[]');
      // Convert to activities format (only show last 10)
      AppState.activities = transactions.slice(-10).reverse().map(tx => ({
        date: tx.date,
        operation: tx.type,
        property: tx.property,
        amount: tx.amount,
        type: tx.amount > 0 ? 'positive' : 'negative'
      }));
    } catch (err) {
      console.warn('Failed to load activities from storage', err);
    }
  },

  listenForUpdates() {
    window.addEventListener('brickflow-trade-recorded', () => {
      this.loadActivitiesFromStorage();
      this.render();
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'brickflow_transactions') {
        this.loadActivitiesFromStorage();
        this.render();
      }
    });
  },

  render() {
    const html = `
      <div class="table-row table-head">
        <span>Data</span>
        <span>Operacja</span>
        <span>Nieruchomość</span>
        <span>Kwota</span>
      </div>
      ${AppState.activities.map(activity => `
        <div class="table-row" data-activity-id="${activity.date}">
          <span>${activity.date}</span>
          <span>${activity.operation}</span>
          <span>${activity.property}</span>
          <span class="amount-${activity.type}">${activity.amount > 0 ? '+ ' : '– '}${formatCurrency(Math.abs(activity.amount))}</span>
        </div>
      `).join('')}
    `;

    updateHTML('.table', html);
  }
};

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================

const KeyboardShortcuts = {
  init() {
    document.addEventListener('keydown', (e) => {
      // Ctrl+1 or Cmd+1: Go to Dashboard
      if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault();
        document.querySelector('.nav-link-active')?.classList.remove('nav-link-active');
        document.querySelector('.nav-link')?.classList.add('nav-link-active');
      }

      // Ctrl+S or Cmd+S: Save (placeholder)
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        console.log('Save action triggered');
      }
    });
  }
};

// ============================================================================
// RESPONSIVE BEHAVIOR
// ============================================================================

const Responsive = {
  init() {
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  },

  handleResize() {
    const width = window.innerWidth;
    const body = document.body;
    
    if (width < 600) {
      body.classList.add('mobile');
    } else {
      body.classList.remove('mobile');
    }
  }
};

// ============================================================================
// ANIMATIONS & TRANSITIONS
// ============================================================================

const Animations = {
  init() {
    this.observeElements();
  },

  observeElements() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(card => {
      observer.observe(card);
    });
  }
};

// ============================================================================
// ACCESSIBILITY
// ============================================================================

const Accessibility = {
  init() {
    this.enhanceKeyboardNavigation();
    this.announceUpdates();
  },

  enhanceKeyboardNavigation() {
    addEventListener('[role="button"]', 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.target.click();
      }
    });
  },

  announceUpdates() {
    // Create live region for screen readers
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.id = 'sr-announcements';
    liveRegion.style.position = 'absolute';
    liveRegion.style.left = '-9999px';
    document.body.appendChild(liveRegion);
  }
};

// ============================================================================
// MAIN APP INITIALIZATION
// ============================================================================

const App = {
  init() {
    console.log('🧱 BrickFlow initializing...');
    
    // Initialize all modules
    Navigation.init();
    PortfolioSummary.init();
    PerformanceChart.init();
    PropertiesList.init();
    Activities.init();
    KeyboardShortcuts.init();
    Responsive.init();
    Animations.init();
    Accessibility.init();

    console.log('✅ BrickFlow initialized successfully');
  }
};

// ============================================================================
// DOM READY
// ============================================================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}

// ============================================================================
// EXPORTS FOR DEBUGGING (Optional)
// ============================================================================

window.BrickFlow = {
  AppState,
  formatCurrency,
  formatPercent,
  updateText,
  updateHTML,
  Navigation,
  PortfolioSummary,
  PerformanceChart,
  PropertiesList,
  Activities
};
