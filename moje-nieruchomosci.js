/**
 * BrickFlow – Moje Nieruchomości
 * Detailed Properties Page JavaScript
 */

// ============================================================================
// STATE & DATA
// ============================================================================

const PropertiesData = { properties: [] };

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
// PROPERTY RENDERING
// ============================================================================

const PropertiesUI = {
  init() {
    // load user's holdings from session (if any)
    this.loadUserHoldings();
    this.render();
    this.attachEventListeners();
    this.listenForUpdates();
  },

  listenForUpdates() {
    // Listen for trades from market page
    window.addEventListener('brickflow-trade-recorded', () => {
      console.log('Holdings updated, re-rendering portfolio...');
      this.loadUserHoldings();
      this.render();
    });

    // Listen for storage changes (cross-tab sync)
    window.addEventListener('storage', (e) => {
      if (e.key === 'brickflow_user_trades' || e.key === 'brickflow_market_state') {
        console.log('Portfolio data updated in another tab');
        this.loadUserHoldings();
        this.render();
      }
    });
  },

  // Load holdings persisted by the market page (sessionStorage key: 'brickflow_user_trades')
  loadUserHoldings() {
    try {
      const key = 'brickflow_user_trades';
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      this.holdings = stored || {};
    } catch (err) {
      console.warn('Failed to load user holdings', err);
      this.holdings = {};
    }
  },

  // Compute current unit price for a property. Prefer live Market.currentBrickPrice if available.
  getCurrentUnitPrice(prop) {
    try {
      if (typeof Market !== 'undefined' && Array.isArray(Market.properties)) {
        const mp = Market.properties.find(p => String(p.id) === String(prop.id));
        if (mp && (typeof mp.currentBrickPrice !== 'undefined')) return mp.currentBrickPrice;
      }
    } catch (e) {
      // ignore
    }
    // fallback: derive from currentValue/totalInvested and bricksPurchased
    const denom = Math.max(1, prop.bricksPurchased || 1);
    const unit = Math.round((prop.currentValue || prop.totalInvested || 0) / denom);
    return unit || 100;
  },

  // Build a small portfolio summary HTML using session holdings and live prices
  buildPortfolioSummary() {
    const holdings = this.holdings || {};
    let totalValue = 0;
    let totalBricks = 0;
    const rows = Object.keys(holdings).map(id => {
      const h = holdings[id];
      const prop = PropertiesData.properties.find(p => String(p.id) === String(id));
      if (!prop) return null;
      const unit = this.getCurrentUnitPrice(prop);
      const value = (h.qty || 0) * unit;
      totalValue += value;
      totalBricks += (h.qty || 0);
      return `<div class="portfolio-row"><span class="portfolio-name">${prop.name}</span><span class="portfolio-value">${formatCurrency(value)}</span></div>`;
    }).filter(Boolean).join('');

    const summaryHtml = `
      <div class="portfolio-summary" style="padding:12px 16px; margin-bottom:12px; border-radius:10px; border:1px solid var(--border); background:#fff;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div>
            <div style="font-size:12px; color:var(--text-muted);">Portfel — Twoje inwestycje</div>
            <div style="font-size:18px; font-weight:700;">Wartość portfela: ${formatCurrency(totalValue)}</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:12px; color:var(--text-muted);">Razem cegiełek</div>
            <div style="font-weight:700">${totalBricks}</div>
          </div>
        </div>
        <div class="portfolio-rows">${rows || ''}</div>
      </div>
    `;

    return summaryHtml;
  },

  // Build properties array from holdings for rendering the portfolio cards
  buildPortfolioProperties() {
    const holdings = this.holdings || {};
    const props = Object.keys(holdings).map(id => {
      const h = holdings[id];
      const snap = h.propSnapshot || {};
      // current unit price (live if Market available)
      const unit = this.getCurrentUnitPrice(snap);
      return {
        id: snap.id || id,
        name: snap.name || `Nieruchomość ${id}`,
        location: snap.location || '—',
        description: snap.description || '',
        thumbnail: snap.thumbnail || 'property-thumb-1',
        purchaseDate: snap.purchaseDate || new Date().toLocaleDateString('pl-PL'),
        bricksPurchased: h.qty || 0,
        totalInvested: h.totalInvested || 0,
        currentValue: (h.qty || 0) * unit,
        yield: snap.yield || 0,
        rentalIncomeMonthly: snap.rentalIncomeMonthly || 0,
        rentalIncome12m: snap.rentalIncome12m || 0,
        capitaGain: snap.capitaGain || 0,
        totalReturn: snap.totalReturn || 0,
        occupancy: snap.occupancy || 0,
        tenantType: snap.tenantType || '—',
        leaseExpiry: snap.leaseExpiry || '—',
        managementType: snap.managementType || '—',
        propertyType: snap.propertyType || '—',
        area: snap.area || 0,
        rooms: snap.rooms || 0,
        floor: snap.floor || '—',
        yearBuilt: snap.yearBuilt || '—',
        energyRating: snap.energyRating || '—',
        maintenanceStatus: snap.maintenanceStatus || '—',
        avgAppreciation: snap.avgAppreciation || 0,
        propertyTax: snap.propertyTax || 0,
        maintenanceFee: snap.maintenanceFee || 0,
        insurance: snap.insurance || 0,
        notes: snap.description || ''
      };
    });
    return props;
  },

  render() {
    const props = this.buildPortfolioProperties();
    const cardsHtml = props.map((prop, index) => `
      <div class="property-card" data-property-id="${prop.id}">
        <!-- Główny rząd: nazwa, daty, przyciski -->
        <div class="property-card-main">
          <!-- Lewa strona: nazwa i lokalizacja -->
          <div class="property-card-info">
            <div class="property-card-thumbnail ${prop.thumbnail}"></div>
            <div class="property-card-text">
              <h3>${prop.name}</h3>
              <p>${prop.location}</p>
            </div>
          </div>

          <!-- Środkowa sekcja: dane inwestycji -->
          <div class="property-investment-data">
            <div class="investment-item">
              <span class="investment-label">Data zakupu</span>
              <span class="investment-value date">${prop.purchaseDate}</span>
            </div>
            <div class="investment-item">
              <span class="investment-label">Cegiełki</span>
              <span class="investment-value brick-count">${prop.bricksPurchased.toLocaleString('pl-PL')}</span>
            </div>
            <div class="investment-item">
              <span class="investment-label">Zainwestowano</span>
              <span class="investment-value amount">${formatCurrency(prop.totalInvested)}</span>
            </div>
          </div>

          <!-- Prawy przycisk: Details -->
          <button class="property-details-btn" data-property-id="${prop.id}">
            Szczegóły
          </button>
        </div>

        <!-- Panel szczegółów (rozwijany) -->
        <div class="property-details-panel" data-property-id="${prop.id}">
          <div class="property-details-content">
            
            <!-- SEKCJA 1: DANE INWESTYCJI -->
            <div class="detail-section">
              <div class="detail-section-title">Twoja inwestycja</div>
              <div class="detail-row">
                <dt>Zainwestowany kapitał:</dt>
                <dd>${formatCurrency(prop.totalInvested)}</dd>
              </div>
              <div class="detail-row">
                <dt>Obecna wartość:</dt>
                <dd>${formatCurrency(prop.currentValue)}</dd>
              </div>
              <div class="detail-row">
                <dt>Zysk kapitałowy:</dt>
                <dd class="positive">+ ${formatCurrency(prop.capitaGain)}</dd>
              </div>
              <div class="detail-row">
                <dt>Zwrot łącznie:</dt>
                <dd class="positive">${formatPercent(prop.totalReturn)}</dd>
              </div>
            </div>

            <!-- SEKCJA 2: PRZYCHODY Z WYNAJMU -->
            <div class="detail-section">
              <div class="detail-section-title">Przychody z wynajmu</div>
              <div class="detail-row">
                <dt>Przychód miesięczny:</dt>
                <dd>${formatCurrency(prop.rentalIncomeMonthly)}</dd>
              </div>
              <div class="detail-row">
                <dt>Przychód 12 miesięcy:</dt>
                <dd class="positive">${formatCurrency(prop.rentalIncome12m)}</dd>
              </div>
              <div class="detail-row">
                <dt>Yield roczny:</dt>
                <dd class="positive">${formatPercent(prop.yield)}</dd>
              </div>
              <div class="detail-row">
                <dt>Zapełnienie:</dt>
                <dd class="positive">${prop.occupancy}%</dd>
              </div>
            </div>

            <!-- SEKCJA 3: DANE NIERUCHOMOŚCI -->
            <div class="detail-section">
              <div class="detail-section-title">O nieruchomości</div>
              <div class="detail-row">
                <dt>Typ nieruchomości:</dt>
                <dd>${prop.propertyType}</dd>
              </div>
              <div class="detail-row">
                <dt>Pow. użytkowa:</dt>
                <dd>${prop.area} m²</dd>
              </div>
              <div class="detail-row">
                <dt>Liczba pokoi:</dt>
                <dd>${prop.rooms || 'brak (lokal)'}</dd>
              </div>
              <div class="detail-row">
                <dt>Piętro:</dt>
                <dd>${prop.floor}</dd>
              </div>
              <div class="detail-row">
                <dt>Rok budowy:</dt>
                <dd>${prop.yearBuilt}</dd>
              </div>
              <div class="detail-row">
                <dt>Stan techniczny:</dt>
                <dd>${prop.maintenanceStatus}</dd>
              </div>
            </div>

            <!-- SEKCJA 4: NAJEM -->
            <div class="detail-section">
              <div class="detail-section-title">Dane najmu</div>
              <div class="detail-row">
                <dt>Typ najemcy:</dt>
                <dd>${prop.tenantType}</dd>
              </div>
              <div class="detail-row">
                <dt>Umowa wygasa:</dt>
                <dd>${prop.leaseExpiry}</dd>
              </div>
              <div class="detail-row">
                <dt>Zarządzanie:</dt>
                <dd>${prop.managementType}</dd>
              </div>
              <div class="detail-row">
                <dt>Klasa energetyczna:</dt>
                <dd class="highlight">${prop.energyRating}</dd>
              </div>
            </div>

            <!-- SEKCJA 5: KOSZTY ROCZNE -->
            <div class="detail-section">
              <div class="detail-section-title">Koszty roczne</div>
              <div class="detail-row">
                <dt>Podatek od nieruchomości:</dt>
                <dd class="negative">– ${formatCurrency(prop.propertyTax)}</dd>
              </div>
              <div class="detail-row">
                <dt>Opłata za zarządzanie:</dt>
                <dd class="negative">– ${formatCurrency(prop.maintenanceFee)}</dd>
              </div>
              <div class="detail-row">
                <dt>Ubezpieczenie:</dt>
                <dd class="negative">– ${formatCurrency(prop.insurance)}</dd>
              </div>
              <div class="detail-row">
                <dt>Łączne koszty:</dt>
                <dd class="negative">– ${formatCurrency(prop.propertyTax + prop.maintenanceFee + prop.insurance)}</dd>
              </div>
            </div>

            <!-- SEKCJA 6: METRYKI -->
            <div class="metrics-grid">
              <div class="metric-box">
                <div class="metric-box-label">Średnia aprecjacja roczna</div>
                <div class="metric-box-value positive">${formatPercent(prop.avgAppreciation)}</div>
              </div>
              <div class="metric-box">
                <div class="metric-box-label">Zwrot netto (po kosztach)</div>
                <div class="metric-box-value positive">${formatPercent(prop.yield - ((prop.propertyTax + prop.maintenanceFee + prop.insurance) / (prop.rentalIncome12m)) * 100)}</div>
              </div>
              <div class="metric-box">
                <div class="metric-box-label">Zwrot kapitałowy</div>
                <div class="metric-box-value">${formatPercent((prop.capitaGain / prop.totalInvested) * 100)}</div>
              </div>
              <div class="metric-box">
                <div class="metric-box-label">Razem ROI</div>
                <div class="metric-box-value positive">${formatPercent(prop.totalReturn)}</div>
              </div>
            </div>

            <!-- SEKCJA 7: NOTATKA -->
            <div class="property-notes">
              ${prop.notes}
            </div>

          </div>
        </div>
      </div>
    `).join('');

    const summaryHtml = this.buildPortfolioSummary();
    updateHTML('#properties-list', summaryHtml + cardsHtml);
  },

  attachEventListeners() {
    const buttons = document.querySelectorAll('.property-details-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const propertyId = btn.dataset.propertyId;
        this.toggleDetails(propertyId);
      });
    });
    // Listen for storage events so portfolio updates when user buys on market in another tab
    if (!this._storageBound) {
      window.addEventListener('storage', (e) => {
        if (e.key === 'brickflow_user_trades') {
          this.loadUserHoldings();
          // re-render to reflect updated holdings
          this.render();
          this.attachEventListeners();
        }
      });
      this._storageBound = true;
    }
  },

  toggleDetails(propertyId) {
    const panel = document.querySelector(`[data-property-id="${propertyId}"].property-details-panel`);
    const button = document.querySelector(`[data-property-id="${propertyId}"].property-details-btn`);

    if (panel) {
      const isExpanded = panel.classList.contains('expanded');
      
      // Zamknij wszystkie inne panele
      document.querySelectorAll('.property-details-panel.expanded').forEach(p => {
        if (p !== panel) {
          p.classList.remove('expanded');
        }
      });

      // Zmień stan bieżącego panelu
      panel.classList.toggle('expanded', !isExpanded);
      button.textContent = isExpanded ? 'Szczegóły' : 'Zamknij';
    }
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
    console.log('🏠 BrickFlow – Moje Nieruchomości initializing...');
    Navigation.init();
    PropertiesUI.init();
    console.log('✅ Properties page loaded successfully');
  }
};

// ============================================================================
// DOM READY
// ============================================================================

// Only initialize the Properties page UI when the page contains the properties list container.
const _shouldInitPropertiesPage = !!document.getElementById('properties-list');
if (_shouldInitPropertiesPage) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }
} else {
  // Skip initialization on other pages to avoid adding event listeners globally
  console.log('Moje nieruchomosci: properties UI not initialized (no #properties-list)');
}

// ============================================================================
// EXPORTS FOR DEBUGGING
// ============================================================================

window.BrickFlowProperties = {
  PropertiesData,
  formatCurrency,
  formatPercent,
  PropertiesUI
};
