/**
 * BrickFlow – Finanse i Cashflow
 * Financial Dashboard JavaScript
 */

// ============================================================================
// CALCULATE FINANCE DATA FROM STORAGE
// ============================================================================

const calculateFinanceDataFromStorage = () => {
  try {
    const transactions = JSON.parse(localStorage.getItem('brickflow_transactions') || '[]');
    const holdings = JSON.parse(localStorage.getItem('brickflow_user_trades') || '{}');
    
    let totalInvested = 0;
    let totalExpenses = 0;
    let totalIncome = 0;

    transactions.forEach(tx => {
      if (tx.flow === 'expense' && tx.category === 'Inwestycja') {
        totalInvested += Math.abs(tx.amount);
      } else if (tx.flow === 'income') {
        totalIncome += tx.amount;
      } else if (tx.flow === 'expense') {
        totalExpenses += Math.abs(tx.amount);
      }
    });

    const portfolioValue = totalInvested + totalIncome - totalExpenses;
    const capitalGain = totalIncome - totalExpenses;
    const monthlyIncome = totalIncome / 12;
    const nettoCashflow = totalIncome - totalExpenses;
    
    return {
      summary: {
        portfolioValue: Math.max(0, portfolioValue),
        totalInvested: totalInvested,
        capitalGain: capitalGain,
        monthlyIncome: monthlyIncome,
        yearlyIncome: totalIncome,
        totalExpenses: totalExpenses,
        cashflowNetto: nettoCashflow
      },
      transactions: transactions.slice(-10).reverse()
    };
  } catch (err) {
    console.warn('Failed to calculate finance data from storage', err);
    return null;
  }
};

// ============================================================================
// FINANCIAL DATA
// ============================================================================

const FinanceData = {
  summary: {
    portfolioValue: 142350,
    totalInvested: 126600,
    capitalGain: 5440 + 2854 + 1772 + 840,
    monthlyIncome: 871,
    yearlyIncome: 10452,
    totalExpenses: 1200 + 950 + 2100 + 1800,
    cashflowNetto: 10452 - 6050
  },

  cashflowData: {
    month: [
      { label: 'Styczeń', income: 850, expense: 520, netto: 330 },
      { label: 'Luty', income: 890, expense: 480, netto: 410 },
      { label: 'Marzec', income: 820, expense: 650, netto: 170 },
      { label: 'Kwiecień', income: 910, expense: 490, netto: 420 },
      { label: 'Maj', income: 870, expense: 520, netto: 350 },
      { label: 'Czerwiec', income: 880, expense: 480, netto: 400 }
    ],
    quarter: [
      { label: 'Q1 2025', income: 2560, expense: 1650, netto: 910 },
      { label: 'Q2 2025', income: 2660, expense: 1490, netto: 1170 },
      { label: 'Q3 2025', income: 2540, expense: 1680, netto: 860 },
      { label: 'Q4 2025', income: 2692, expense: 1230, netto: 1462 }
    ],
    year: [
      { label: '2022', income: 9800, expense: 4200, netto: 5600 },
      { label: '2023', income: 10200, expense: 4500, netto: 5700 },
      { label: '2024', income: 10500, expense: 4800, netto: 5700 },
      { label: '2025', income: 10452, expense: 6050, netto: 4402 }
    ],
    all: [
      { label: '2022', income: 9800, expense: 4200, netto: 5600 },
      { label: '2023', income: 10200, expense: 4500, netto: 5700 },
      { label: '2024', income: 10500, expense: 4800, netto: 5700 },
      { label: '2025', income: 10452, expense: 6050, netto: 4402 }
    ]
  },

  forecasts: [
    { period: '3 miesiące', value: 146200, change: 2.7 },
    { period: '6 miesięcy', value: 150800, change: 5.9 },
    { period: '1 rok', value: 158600, change: 11.4 },
    { period: '3 lata', value: 185400, change: 30.3 }
  ],

  metrics: [
    { label: 'ROI Roczny', value: '10.3', unit: '%' },
    { label: 'Cashflow Netto', value: '4 402', unit: 'zł' },
    { label: 'Wskaźnik Rentowności', value: '8.2', unit: '%' },
    { label: 'Wskaźnik Pokrycia', value: '1.73', unit: 'x' },
    { label: 'Dochód Bierny', value: '10 452', unit: 'zł' },
    { label: 'Równowaga Portfela', value: 'Dobra', unit: '' }
  ],

  transactions: [
    { date: '12.11.2025', type: 'Wpłata', property: 'Warszawa, Mokotów', category: 'Czynsz', amount: 286, flow: 'income' },
    { date: '12.11.2025', type: 'Opłata', property: 'Warszawa, Mokotów', category: 'Podatek', amount: -100, flow: 'expense' },
    { date: '11.11.2025', type: 'Wpłata', property: 'Kraków, Podgórze', category: 'Czynsz', amount: 234, flow: 'income' },
    { date: '11.11.2025', type: 'Opłata', property: 'Kraków, Podgórze', category: 'Zarządzanie', amount: -37, flow: 'expense' },
    { date: '10.11.2025', type: 'Wpłata', property: 'Wrocław, Centrum', category: 'Czynsz', amount: 147, flow: 'income' },
    { date: '10.11.2025', type: 'Opłata', property: 'Wrocław, Centrum', category: 'Podatek', amount: -175, flow: 'expense' },
    { date: '09.11.2025', type: 'Wpłata', property: 'Gdańsk, Przymorze', category: 'Czynsz', amount: 204, flow: 'income' },
    { date: '08.11.2025', type: 'Opłata', property: 'Gdańsk, Przymorze', category: 'Ubezpieczenie', amount: -41, flow: 'expense' },
    { date: '02.11.2025', type: 'Wycofanie', property: 'Portfel', category: 'Wypłata', amount: -2000, flow: 'expense' },
    { date: '28.10.2025', type: 'Reinwestycja', property: 'Kraków, Podgórze', category: 'Zakup cegiełek', amount: -380, flow: 'expense' }
  ]
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const formatCurrency = (value) => {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0
  }).format(value);
};

const formatCurrencyDecimal = (value) => {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

const formatPercent = (value, decimals = 1) => {
  return value.toFixed(decimals) + '%';
};

const updateHTML = (selector, html) => {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = html;
};

// ============================================================================
// MAIN DASHBOARD CARDS
// ============================================================================

const FinanceDashboard = {
  init() {
    this.updateFromStorage();
    this.renderCards();
    this.listenForUpdates();
  },

  updateFromStorage() {
    const calculated = calculateFinanceDataFromStorage();
    if (calculated) {
      FinanceData.summary = calculated.summary;
      FinanceData.transactions = calculated.transactions;
    }
  },

  listenForUpdates() {
    window.addEventListener('brickflow-trade-recorded', () => {
      this.updateFromStorage();
      this.renderCards();
      TransactionsTable.render();
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'brickflow_transactions') {
        this.updateFromStorage();
        this.renderCards();
        TransactionsTable.render();
      }
    });
  },

  renderCards() {
    const summary = FinanceData.summary;
    
    const html = `
      <div class="finance-card primary">
        <div class="finance-card-label">Wartość portfela</div>
        <div class="finance-card-value link-value" id="portfolio-value-link">
          ${formatCurrency(summary.portfolioValue)}
        </div>
        <div class="finance-card-change positive">
          ↑ ${formatPercent((summary.capitalGain / summary.totalInvested) * 100)} od początku
        </div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Zainwestowano</div>
        <div class="finance-card-value">${formatCurrency(summary.totalInvested)}</div>
        <div class="finance-card-change">Kapitał początkowy</div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Zysk kapitałowy</div>
        <div class="finance-card-value" style="color: var(--positive);">${formatCurrency(summary.capitalGain)}</div>
        <div class="finance-card-change positive">
          ↑ ${formatPercent((summary.capitalGain / summary.totalInvested) * 100)}
        </div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Dochód miesięczny</div>
        <div class="finance-card-value" style="color: var(--positive);">${formatCurrency(summary.monthlyIncome)}</div>
        <div class="finance-card-change positive">Średnia z 12 m-cy</div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Dochód roczny</div>
        <div class="finance-card-value" style="color: var(--positive);">${formatCurrency(summary.yearlyIncome)}</div>
        <div class="finance-card-change positive">
          ↑ ${formatPercent((summary.yearlyIncome / summary.totalInvested) * 100)}
        </div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Koszty roczne</div>
        <div class="finance-card-value" style="color: var(--negative);">${formatCurrency(summary.totalExpenses)}</div>
        <div class="finance-card-change negative">Podatki, ubezpieczenie</div>
      </div>

      <div class="finance-card">
        <div class="finance-card-label">Cashflow netto</div>
        <div class="finance-card-value" style="color: var(--positive);">${formatCurrency(summary.cashflowNetto)}</div>
        <div class="finance-card-change positive">Dochód netto roczny</div>
      </div>
    `;

    updateHTML('#finance-dashboard', html);
    this.attachPortfolioLink();
  },

  attachPortfolioLink() {
    const link = document.getElementById('portfolio-value-link');
    if (link) {
      link.addEventListener('click', () => {
        window.location.href = 'finanse-cashflow.html';
      });
    }
  }
};

// ============================================================================
// CASHFLOW CHART
// ============================================================================

const CashflowChart = {
  currentPeriod: 'month',

  init() {
    this.attachPeriodButtons();
    this.renderChart('month');
  },

  attachPeriodButtons() {
    const buttons = document.querySelectorAll('.period-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        buttons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.currentPeriod = e.target.dataset.period;
        this.renderChart(this.currentPeriod);
      });
    });
  },

  renderChart(period) {
    const data = FinanceData.cashflowData[period];
    const maxValue = Math.max(...data.map(d => Math.max(d.income, d.expense)));
    
    const html = data.map(item => {
      const incomeHeight = (item.income / maxValue) * 100;
      const expenseHeight = (item.expense / maxValue) * 100;
      
      return `
        <div class="bar-column" title="${item.label}: Przychód ${formatCurrency(item.income)}, Wydatek ${formatCurrency(item.expense)}">
          <div style="display: flex; width: 100%; height: 160px; align-items: flex-end; justify-content: center; gap: 4px;">
            <div class="bar" style="background: linear-gradient(180deg, #15803d, #22c55e); height: ${incomeHeight}%;"></div>
            <div class="bar" style="background: linear-gradient(180deg, #b91c1c, #ef4444); height: ${expenseHeight}%;"></div>
          </div>
          <div class="bar-label">${item.label}</div>
        </div>
      `;
    }).join('');

    updateHTML('#cashflow-chart', html);
  }
};

// ============================================================================
// FORECASTS
// ============================================================================

const Forecasts = {
  init() {
    this.render();
  },

  render() {
    const html = FinanceData.forecasts.map(forecast => `
      <div class="forecast-item">
        <div class="forecast-period">${forecast.period}</div>
        <div class="forecast-value">${formatCurrency(forecast.value)}</div>
        <div class="forecast-change positive">
          ↑ ${formatPercent(forecast.change)} wzrostu
        </div>
      </div>
    `).join('');

    updateHTML('#forecast-grid', html);
  }
};

// ============================================================================
// PERFORMANCE METRICS
// ============================================================================

const PerformanceMetrics = {
  init() {
    this.render();
  },

  render() {
    const html = FinanceData.metrics.map(metric => {
      const isNumeric = !isNaN(metric.value.replace(',', '.'));
      const isPositive = parseFloat(metric.value.replace(',', '.')) > 0 || metric.value === 'Dobra';
      
      return `
        <div class="metric-card">
          <div class="metric-label">${metric.label}</div>
          <div class="metric-value ${isPositive ? 'positive' : ''}">
            ${metric.value}${metric.unit}
          </div>
        </div>
      `;
    }).join('');

    updateHTML('#performance-metrics', html);
  }
};

// ============================================================================
// TRANSACTIONS TABLE
// ============================================================================

const TransactionsTable = {
  init() {
    this.render();
  },

  render() {
    const html = FinanceData.transactions.map(tx => `
      <tr>
        <td class="transaction-date">${tx.date}</td>
        <td class="transaction-type">${tx.type}</td>
        <td>${tx.property}</td>
        <td>${tx.category}</td>
        <td class="transaction-amount ${tx.flow}">
          ${tx.amount > 0 ? '+' : '–'} ${formatCurrency(Math.abs(tx.amount))}
        </td>
      </tr>
    `).join('');

    updateHTML('#transactions-body', html);
  }
};

// ============================================================================
// NAVIGATION
// ============================================================================

const Navigation = {
  init() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        if (link.tagName === 'A') return;
        navLinks.forEach(l => l.classList.remove('nav-link-active'));
        e.target.classList.add('nav-link-active');
      });
    });
  }
};

// ============================================================================
// APP INITIALIZATION
// ============================================================================

const App = {
  init() {
    console.log('💰 BrickFlow – Finanse i Cashflow initializing...');
    
    Navigation.init();
    FinanceDashboard.init();
    CashflowChart.init();
    Forecasts.init();
    PerformanceMetrics.init();
    TransactionsTable.init();

    console.log('✅ Finance page loaded successfully');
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
// EXPORTS FOR DEBUGGING
// ============================================================================

window.BrickFlowFinance = {
  FinanceData,
  formatCurrency,
  formatPercent,
  FinanceDashboard,
  CashflowChart,
  Forecasts,
  PerformanceMetrics,
  TransactionsTable
};
