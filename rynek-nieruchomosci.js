/**
 * Rynek nieruchomości – JS
 * Renders listings, filters, Learn More and Buy Bricks trade modal
 */

// Extended property data with 30 fictional offers – realistic Polish market prices
// Prices based on 2024 market: Warsaw 10,000-15,000 PLN/m², Kraków/Wrocław 8,000-12,000 PLN/m², Tier-2 cities 5,000-8,000 PLN/m²
const MarketProperties = {
  properties: [
    { id: 1, name: 'Warszawa, Mokotów – 2 pokoje', location: 'Warszawa, dzielnica Mokotów', description: 'Mieszkanie o pow. 48 m², najem długoterminowy', thumbnail: 'property-thumb-1', purchaseDate: '15.03.2023', bricksPurchased: 480, totalInvested: 480000, currentValue: 528000, yield: 6.4, propertyType: 'Mieszkanie', area: 48, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 2, name: 'Kraków, Podgórze – kawalerka', location: 'Kraków, dzielnica Podgórze', description: 'Kawalerka o pow. 32 m², najem krótkoterminowy', thumbnail: 'property-thumb-2', purchaseDate: '22.07.2023', bricksPurchased: 288, totalInvested: 288000, currentValue: 316800, yield: 8.9, propertyType: 'Mieszkanie', area: 32, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Wymaga remontu' },
    { id: 3, name: 'Wrocław, centrum – lokal usługowy', location: 'Wrocław, Rynek – centrum miasta', description: 'Lokal usługowy o pow. 80 m², umowa z restauracją', thumbnail: 'property-thumb-3', purchaseDate: '10.11.2023', bricksPurchased: 640, totalInvested: 640000, currentValue: 686400, yield: 7.3, propertyType: 'Lokal usługowy', area: 80, tenantType: 'Korporacyjny', maintenanceStatus: 'Wymaga gruntownego remontu' },
    { id: 4, name: 'Gdańsk, Przymorze – 3 pokoje', location: 'Gdańsk, dzielnica Przymorze', description: 'Apartament o pow. 75 m², najem długoterminowy', thumbnail: 'property-thumb-1', purchaseDate: '08.02.2024', bricksPurchased: 525, totalInvested: 525000, currentValue: 556500, yield: 5.8, propertyType: 'Mieszkanie', area: 75, tenantType: 'Długoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 5, name: 'Poznań, Stare Miasto – 2 pokoje', location: 'Poznań, historyczne Stare Miasto', description: 'Zabytkowe mieszkanie o pow. 56 m²', thumbnail: 'property-thumb-2', purchaseDate: '20.01.2024', bricksPurchased: 448, totalInvested: 448000, currentValue: 492800, yield: 7.1, propertyType: 'Mieszkanie', area: 56, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 6, name: 'Łódź, Śródmieście – studio', location: 'Łódź, centrum biznesowe', description: 'Studio o pow. 28 m², idealne dla singli', thumbnail: 'property-thumb-3', purchaseDate: '05.03.2024', bricksPurchased: 224, totalInvested: 224000, currentValue: 244640, yield: 9.2, propertyType: 'Studio', area: 28, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Wymaga remontu' },
    { id: 7, name: 'Wrocław, Przedzamcze – 3 pokoje', location: 'Wrocław, dzielnica Przedzamcze', description: 'Komfortowy apartament o pow. 82 m²', thumbnail: 'property-thumb-1', purchaseDate: '18.04.2024', bricksPurchased: 656, totalInvested: 656000, currentValue: 720160, yield: 6.8, propertyType: 'Mieszkanie', area: 82, tenantType: 'Długoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 8, name: 'Szczecin, Centrum – 1 pokój', location: 'Szczecin, dzielnica Centrum', description: 'Nowoczesny apartament o pow. 38 m²', thumbnail: 'property-thumb-2', purchaseDate: '02.05.2024', bricksPurchased: 304, totalInvested: 304000, currentValue: 332640, yield: 8.5, propertyType: 'Mieszkanie', area: 38, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 9, name: 'Trójmiasto, Gdynia – 2 pokoje', location: 'Gdynia, dzielnica portowa', description: 'Mieszkanie z widokiem na morze, pow. 62 m²', thumbnail: 'property-thumb-3', purchaseDate: '14.06.2024', bricksPurchased: 496, totalInvested: 496000, currentValue: 545600, yield: 7.4, propertyType: 'Mieszkanie', area: 62, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 10, name: 'Katowice, Centrum – biuro', location: 'Katowice, Business District', description: 'Nowoczesne biuro o pow. 45 m²', thumbnail: 'property-thumb-1', purchaseDate: '28.06.2024', bricksPurchased: 360, totalInvested: 360000, currentValue: 396000, yield: 8.0, propertyType: 'Biuro', area: 45, tenantType: 'Korporacyjny', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 11, name: 'Warszawa, Piaseczno – dom', location: 'Piaseczno, przedmieścia Warszawy', description: 'Dom jednorodzinny o pow. 120 m²', thumbnail: 'property-thumb-2', purchaseDate: '11.07.2024', bricksPurchased: 1000, totalInvested: 1000000, currentValue: 1100000, yield: 5.5, propertyType: 'Dom', area: 120, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 12, name: 'Kraków, Tarnów – lokal handlowy', location: 'Tarnów, główna ulica handlowa', description: 'Lokal o pow. 35 m², idealny na sklep', thumbnail: 'property-thumb-3', purchaseDate: '25.07.2024', bricksPurchased: 280, totalInvested: 280000, currentValue: 308000, yield: 9.5, propertyType: 'Lokal handlowy', area: 35, tenantType: 'Korporacyjny', maintenanceStatus: 'Wymaga remontu' },
    { id: 13, name: 'Poznań, Malta – 2 pokoje', location: 'Poznań, dzielnica Malta', description: 'Apartament blisko jeziorka, pow. 58 m²', thumbnail: 'property-thumb-1', purchaseDate: '08.08.2024', bricksPurchased: 464, totalInvested: 464000, currentValue: 510400, yield: 6.9, propertyType: 'Mieszkanie', area: 58, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 14, name: 'Łódź, Piotrkowska – studio', location: 'Łódź, słynna ulica Piotrkowska', description: 'Studio o pow. 25 m², prime location', thumbnail: 'property-thumb-2', purchaseDate: '22.08.2024', bricksPurchased: 200, totalInvested: 200000, currentValue: 220000, yield: 10.2, propertyType: 'Studio', area: 25, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 15, name: 'Wrocław, Nadodrze – 4 pokoje', location: 'Wrocław, trendy dzielnica Nadodrze', description: 'Spacerny apartament o pow. 95 m²', thumbnail: 'property-thumb-3', purchaseDate: '05.09.2024', bricksPurchased: 760, totalInvested: 760000, currentValue: 836000, yield: 7.6, propertyType: 'Mieszkanie', area: 95, tenantType: 'Długoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 16, name: 'Warszawa, Praga – 1 pokój', location: 'Warszawa, Praga Północ', description: 'Renovowane studio o pow. 29 m²', thumbnail: 'property-thumb-1', purchaseDate: '03.09.2024', bricksPurchased: 261, totalInvested: 261000, currentValue: 287100, yield: 9.8, propertyType: 'Studio', area: 29, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 17, name: 'Kraków, Kazimierz – 2 pokoje', location: 'Kraków, dzielnica Kazimierz', description: 'Artystyczne mieszkanie, pow. 52 m²', thumbnail: 'property-thumb-2', purchaseDate: '10.09.2024', bricksPurchased: 416, totalInvested: 416000, currentValue: 457600, yield: 7.7, propertyType: 'Mieszkanie', area: 52, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 18, name: 'Wrocław, Śródmieście – kawalerka', location: 'Wrocław, centrum', description: 'Nowoczesna kawalerka, pow. 33 m²', thumbnail: 'property-thumb-3', purchaseDate: '17.09.2024', bricksPurchased: 264, totalInvested: 264000, currentValue: 289920, yield: 8.3, propertyType: 'Mieszkanie', area: 33, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 19, name: 'Gdańsk, Oliwa – 3 pokoje', location: 'Gdańsk, dzielnica Oliwa', description: 'Komfortowy apartament, pow. 68 m²', thumbnail: 'property-thumb-1', purchaseDate: '24.09.2024', bricksPurchased: 544, totalInvested: 544000, currentValue: 598400, yield: 6.5, propertyType: 'Mieszkanie', area: 68, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 20, name: 'Poznań, Strzeszyn – dom', location: 'Poznań, dzielnica Strzeszyn', description: 'Przestronny dom, pow. 140 m²', thumbnail: 'property-thumb-2', purchaseDate: '01.10.2024', bricksPurchased: 1050, totalInvested: 1050000, currentValue: 1155000, yield: 5.2, propertyType: 'Dom', area: 140, tenantType: 'Długoterminowy', maintenanceStatus: 'Wymaga remontu' },
    { id: 21, name: 'Łódź, Bałuty – 2 pokoje', location: 'Łódź, dzielnica Bałuty', description: 'Odnowione mieszkanie, pow. 54 m²', thumbnail: 'property-thumb-3', purchaseDate: '08.10.2024', bricksPurchased: 432, totalInvested: 432000, currentValue: 475200, yield: 7.8, propertyType: 'Mieszkanie', area: 54, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 22, name: 'Szczecin, Bemowo – 1 pokój', location: 'Szczecin, dzielnica Bemowo', description: 'Przytulne studio, pow. 26 m²', thumbnail: 'property-thumb-1', purchaseDate: '15.10.2024', bricksPurchased: 208, totalInvested: 208000, currentValue: 228800, yield: 9.7, propertyType: 'Studio', area: 26, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 23, name: 'Trójmiasto, Sopot – 2 pokoje', location: 'Sopot, deptak i plaża', description: 'Luksusowy apartament, pow. 71 m²', thumbnail: 'property-thumb-2', purchaseDate: '22.10.2024', bricksPurchased: 568, totalInvested: 568000, currentValue: 624800, yield: 6.1, propertyType: 'Mieszkanie', area: 71, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 24, name: 'Katowice, Piekary – garaż + biuro', location: 'Katowice, Business Park', description: 'Komercyjne pomieszczenie, pow. 52 m²', thumbnail: 'property-thumb-3', purchaseDate: '29.10.2024', bricksPurchased: 416, totalInvested: 416000, currentValue: 457600, yield: 8.2, propertyType: 'Biuro', area: 52, tenantType: 'Korporacyjny', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 25, name: 'Warszawa, Zachodnia – 3 pokoje', location: 'Warszawa, dzielnica Zachodnia', description: 'Familijny apartament, pow. 78 m²', thumbnail: 'property-thumb-1', purchaseDate: '05.11.2024', bricksPurchased: 624, totalInvested: 624000, currentValue: 686400, yield: 6.3, propertyType: 'Mieszkanie', area: 78, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 26, name: 'Kraków, Podgórze – dom na wynajem', location: 'Kraków, Podgórze Górne', description: 'Tradycyjny dom, pow. 110 m²', thumbnail: 'property-thumb-2', purchaseDate: '12.11.2024', bricksPurchased: 880, totalInvested: 880000, currentValue: 968000, yield: 5.9, propertyType: 'Dom', area: 110, tenantType: 'Długoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 27, name: 'Wrocław, Huby – 2 pokoje', location: 'Wrocław, dzielnica Huby', description: 'Kompaktowe mieszkanie, pow. 44 m²', thumbnail: 'property-thumb-3', purchaseDate: '19.11.2024', bricksPurchased: 352, totalInvested: 352000, currentValue: 387200, yield: 8.1, propertyType: 'Mieszkanie', area: 44, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 28, name: 'Gdańsk, Siedlce – kawalerka', location: 'Gdańsk, dzielnica Siedlce', description: 'Nowoczesna kawalerka, pow. 31 m²', thumbnail: 'property-thumb-1', purchaseDate: '26.11.2024', bricksPurchased: 248, totalInvested: 248000, currentValue: 272800, yield: 9.3, propertyType: 'Mieszkanie', area: 31, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Bardzo dobry stan' },
    { id: 29, name: 'Poznań, Nowe Miasto – 1 pokój', location: 'Poznań, Nowe Miasto', description: 'Centrum usługowo-mieszkaniowe, pow. 36 m²', thumbnail: 'property-thumb-2', purchaseDate: '03.12.2024', bricksPurchased: 288, totalInvested: 288000, currentValue: 316800, yield: 8.8, propertyType: 'Mieszkanie', area: 36, tenantType: 'Krótkoterminowy', maintenanceStatus: 'Dobry stan' },
    { id: 30, name: 'Łódź, Radogoszcz – 4 pokoje', location: 'Łódź, dzielnica Radogoszcz', description: 'Rodzinny dom z ogrodem, pow. 135 m²', thumbnail: 'property-thumb-3', purchaseDate: '10.12.2024', bricksPurchased: 1080, totalInvested: 1080000, currentValue: 1188000, yield: 5.6, propertyType: 'Dom', area: 135, tenantType: 'Długoterminowy', maintenanceStatus: 'Wymaga remontu' }
  ]
};

// Use PropertiesData from `moje-nieruchomosci.js` (it defines `PropertiesData`)

const Market = {
  init() {
    // Use MarketProperties data first, fallback to PropertiesData
    this.properties = MarketProperties.properties || (typeof PropertiesData !== 'undefined' ? PropertiesData.properties : []);

    this.cacheEls();
    // initialize market prices (sets initialBrickPrice/currentBrickPrice/priceHistory)
    this.initMarketPrices();
    // load user's holdings from session (if any)
    this.loadUserHoldings();
    // render UI
    this.renderRecommended();
    this.renderAll(this.properties);
    this.attachFilters();
    this.setupModal();
    // start ticker after render so DOM elements exist for updates
    this.startMarketTicker();
  },

  cacheEls() {
    this.recommendedEl = document.getElementById('recommended-list');
    this.allEl = document.getElementById('all-listings');
    this.filterTenant = document.getElementById('filter-tenant');
    this.filterStatus = document.getElementById('filter-status');
    this.filterAreaMin = document.getElementById('filter-area-min');
    this.filterAreaMax = document.getElementById('filter-area-max');
    this.filterPriceMin = document.getElementById('filter-price-min');
    this.filterPriceMax = document.getElementById('filter-price-max');
    this.filterApply = document.getElementById('filter-apply');
    this.modalBackdrop = document.getElementById('modal-backdrop');
    this.modalRoot = document.getElementById('modal-root');
  },

  createCard(prop, small=false) {
    const card = document.createElement('div');
    card.className = 'listing-card';
    // add data-id for robust lookup
    card.setAttribute('data-id', prop.id);

    const top = document.createElement('div'); top.className = 'listing-top';
    const thumb = document.createElement('div'); thumb.className = 'listing-thumb ' + (prop.thumbnail || 'property-thumb-1');

    const meta = document.createElement('div'); meta.className = 'listing-meta';
    const title = document.createElement('div'); title.className = 'listing-title'; title.textContent = prop.name;
    const sub = document.createElement('div'); sub.className = 'listing-sub'; sub.textContent = `${prop.propertyType || ''} · ${prop.area || '?'} m²`;
    const price = document.createElement('div'); price.className = 'listing-sub'; price.textContent = `Cena rynkowa: ${formatCurrency(prop.currentValue || prop.totalInvested || 0)}`;
    const brickPrice = document.createElement('div'); brickPrice.className = 'brick-price listing-sub';
    // display current brick price (will be set/updated from market state)
    brickPrice.textContent = `Cegiełka: ${formatCurrency(prop.currentBrickPrice || 100)}`;
    const brickChange = document.createElement('span'); brickChange.className = 'brick-change'; brickChange.style.marginLeft = '8px';
    brickPrice.appendChild(brickChange);

    meta.appendChild(title); meta.appendChild(sub); meta.appendChild(price); meta.appendChild(brickPrice);
    // user holdings indicator (will be updated if user owns bricks)
    const userHold = document.createElement('div'); userHold.className = 'user-holdings listing-sub';
    userHold.textContent = prop.userOwned ? `Twoje cegiełki: ${prop.userOwned}` : '';
    meta.appendChild(userHold);
    top.appendChild(thumb); top.appendChild(meta);

    const bottom = document.createElement('div'); bottom.className = 'listing-bottom';
    const leftBtn = document.createElement('button'); leftBtn.className = 'btn-left'; leftBtn.textContent = 'Szczegóły';

    const rightBtn = document.createElement('button'); rightBtn.className = 'btn-right'; rightBtn.textContent = 'Kup cegiełki';

    bottom.appendChild(leftBtn); bottom.appendChild(rightBtn);

    card.appendChild(top); if (!small) card.appendChild(bottom);

    return card;
  },

  // Initialize per-property market state: currentBrickPrice and priceHistory.
  initMarketPrices() {
    try {
      const key = 'brickflow_market_state';
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      this.marketStateKey = key;
      this.marketState = stored || {};

      this.properties.forEach(prop => {
        const s = this.marketState[prop.id];
        if (s) {
          prop.initialBrickPrice = s.initialBrickPrice || 100;
          prop.currentBrickPrice = s.currentBrickPrice || prop.initialBrickPrice;
          prop.priceHistory = s.priceHistory || [prop.currentBrickPrice];
        } else {
          prop.initialBrickPrice = 100;
          prop.currentBrickPrice = 100;
          prop.priceHistory = [100];
          this.marketState[prop.id] = {
            initialBrickPrice: 100,
            currentBrickPrice: 100,
            priceHistory: [100],
            lastUpdate: Date.now()
          };
        }
      });

      localStorage.setItem(this.marketStateKey, JSON.stringify(this.marketState));
    } catch (err) {
      console.warn('Failed to init market prices', err);
    }
  },

  saveMarketState() {
    try {
      const s = this.marketState || {};
      this.properties.forEach(prop => {
        s[prop.id] = s[prop.id] || {};
        s[prop.id].initialBrickPrice = prop.initialBrickPrice || 100;
        s[prop.id].currentBrickPrice = prop.currentBrickPrice || (prop.initialBrickPrice || 100);
        s[prop.id].priceHistory = prop.priceHistory || [s[prop.id].currentBrickPrice];
        s[prop.id].lastUpdate = Date.now();
      });
      localStorage.setItem(this.marketStateKey, JSON.stringify(s));
      this.marketState = s;
    } catch (err) {
      console.warn('Failed to save market state', err);
    }
  },

  // User holdings persistence (per-session)
  loadUserHoldings() {
    try {
      const key = 'brickflow_user_trades';
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      this.holdingsKey = key;
      this.holdings = stored || {};
      // attach holdings count to properties for UI
      this.properties.forEach(p => {
        const h = this.holdings[p.id];
        p.userOwned = h ? h.qty : 0;
        p.userInvested = h ? h.totalInvested : 0;
      });
    } catch (err) {
      console.warn('Failed to load user holdings', err);
      this.holdings = {};
    }
  },

  saveUserHoldings() {
    try {
      localStorage.setItem(this.holdingsKey, JSON.stringify(this.holdings || {}));
    } catch (err) {
      console.warn('Failed to save user holdings', err);
    }
  },

  // Record a market-order buy trade. No price impact applied.
  recordTrade(propId, qty, pricePerUnit) {
    try {
      qty = parseInt(qty) || 0;
      if (qty <= 0) return { success: false, error: 'Invalid quantity' };
      
      // Find property first to get snapshot
      const prop = this.properties.find(p => String(p.id) === String(propId));
      if (!prop) return { success: false, error: 'Property not found' };
      
      const total = qty * pricePerUnit;
      this.holdings = this.holdings || {};
      const cur = this.holdings[propId] || { qty: 0, totalInvested: 0, propSnapshot: null };
      cur.qty = (cur.qty || 0) + qty;
      cur.totalInvested = (cur.totalInvested || 0) + total;
      
      // store a lightweight snapshot of property metadata so portfolio page can render exact fields
      const propSnapshot = {
        id: prop.id,
        name: prop.name,
        location: prop.location,
        thumbnail: prop.thumbnail || 'property-thumb-1',
        purchaseDate: prop.purchaseDate || new Date().toLocaleDateString('pl-PL'),
        bricksPurchased: prop.bricksPurchased || 0,
        totalInvested: prop.totalInvested || 0,
        currentValue: prop.currentValue || prop.totalInvested || 0,
        yield: prop.yield || 0,
        propertyType: prop.propertyType || '',
        area: prop.area || 0,
        description: prop.description || ''
      };
      cur.propSnapshot = propSnapshot;
      this.holdings[propId] = cur;
      this.saveUserHoldings();

      // reflect on in-memory property object and update card UI
      prop.userOwned = cur.qty;
      prop.userInvested = cur.totalInvested;
      // update card DOM if present
      const card = document.querySelector(`.listing-card[data-id="${prop.id}"]`);
      if (card) {
        const holdingsEl = card.querySelector('.user-holdings');
        if (holdingsEl) holdingsEl.textContent = prop.userOwned ? `Twoje cegiełki: ${prop.userOwned}` : '';
      }

      // Record transaction for finance dashboard
      this.recordTransaction({
        date: new Date().toLocaleDateString('pl-PL'),
        type: 'Zakup cegiełek',
        property: prop.name,
        category: 'Inwestycja',
        amount: -total,
        flow: 'expense',
        qty: qty,
        pricePerUnit: pricePerUnit
      });

      // Emit event for other modules to listen
      window.dispatchEvent(new CustomEvent('brickflow-trade-recorded', { 
        detail: { propId, qty, total, prop }
      }));

      return { success: true, qty, total };
    } catch (err) {
      console.warn('Failed to record trade', err);
      return { success: false, error: err.message };
    }
  },

  // Record transaction in localStorage
  recordTransaction(tx) {
    try {
      const key = 'brickflow_transactions';
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      stored.push({
        ...tx,
        id: Date.now(),
        timestamp: new Date().toISOString()
      });
      localStorage.setItem(key, JSON.stringify(stored));
    } catch (err) {
      console.warn('Failed to record transaction', err);
    }
  },

  // Start a lightweight market ticker that randomly moves prices (simulates stock-like behavior)
  startMarketTicker(intervalMs = 5000) {
    if (this._ticker) return;
    this._ticker = setInterval(() => {
      this.properties.forEach(prop => {
        // small random walk: ±1% per tick
        const drift = (Math.random() - 0.5) * 0.02; // -1% .. +1%
        const prev = prop.currentBrickPrice || (prop.initialBrickPrice || 100);
        let next = Math.max(10, Math.round(prev * (1 + drift)));
        // push to history, keep last 40 points
        prop.priceHistory = prop.priceHistory || [prev];
        prop.priceHistory.push(next);
        if (prop.priceHistory.length > 40) prop.priceHistory.shift();
        prop.currentBrickPrice = next;

        // update DOM if card is present
        const card = document.querySelector(`.listing-card[data-id="${prop.id}"]`);
        if (card) {
          const el = card.querySelector('.brick-price');
          if (el) el.firstChild && (el.firstChild.nodeValue = `Cegiełka: ${formatCurrency(prop.currentBrickPrice)}`);
          const changeEl = card.querySelector('.brick-change');
          if (changeEl) {
            const base = prop.priceHistory[0] || prop.initialBrickPrice || 100;
            const changePct = ((prop.currentBrickPrice - base) / base) * 100;
            changeEl.textContent = `${changePct >= 0 ? '+' : ''}${changePct.toFixed(2)}%`;
            changeEl.style.color = changePct >= 0 ? 'var(--positive)' : 'var(--negative)';
          }
          // update user holdings display (if any)
          const holdingsEl = card.querySelector('.user-holdings');
          if (holdingsEl) holdingsEl.textContent = prop.userOwned ? `Twoje cegiełki: ${prop.userOwned}` : '';
        }
      });

      this.saveMarketState();
    }, intervalMs);
  },

  renderRecommended() {
    this.recommendedEl.innerHTML = '';
    const recommended = this.properties.slice(0, 3);
    recommended.forEach(prop => {
      const card = this.createCard(prop, true);
      this.recommendedEl.appendChild(card);
    });
  },

  renderAll(list) {
    this.allEl.innerHTML = '';
    list.forEach(prop => {
      const card = this.createCard(prop);
      this.allEl.appendChild(card);
    });
  },

  attachFilters() {
    this.filterApply.addEventListener('click', () => {
      const tenant = this.filterTenant.value;
      const status = this.filterStatus.value;
      const areaMin = parseFloat(this.filterAreaMin.value) || 0;
      const areaMax = parseFloat(this.filterAreaMax.value) || Infinity;
      const priceMin = parseFloat(this.filterPriceMin.value) || 0;
      const priceMax = parseFloat(this.filterPriceMax.value) || Infinity;

      const filtered = this.properties.filter(p => {
        const tenantOk = tenant === 'any' || (p.tenantType && p.tenantType.includes(tenant.replace('Krótkoterminowy','Krótkoterminowy')));
        const statusOk = status === 'any' || (status === 'existing' && p.maintenanceStatus && p.maintenanceStatus.toLowerCase().indexOf('wymaga')===-1) || (status === 'construction' && p.maintenanceStatus && p.maintenanceStatus.toLowerCase().indexOf('wymaga')>-1);
        const area = p.area || 0;
        const price = p.currentValue || p.totalInvested || 0;
        const areaOk = area >= areaMin && area <= areaMax;
        const priceOk = price >= priceMin && price <= priceMax;
        return tenantOk && statusOk && areaOk && priceOk;
      });

      this.renderAll(filtered);
    });
  },

  setupModal() {
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.closeModal();
    });
  },

  openLearnMore(prop) {
    const html = `
      <div class="modal-header">
        <div class="modal-title">Szczegóły: ${prop.name}</div>
        <button class="modal-close" id="modal-close">✕</button>
      </div>
      <div>
        <p><strong>Lokalizacja:</strong> ${prop.location || '—'}</p>
        <p><strong>Typ:</strong> ${prop.propertyType || '—'}</p>
        <p><strong>Powierzchnia:</strong> ${prop.area ? prop.area + ' m²' : '—'}</p>
        <p><strong>Stan:</strong> ${prop.maintenanceStatus || '—'}</p>
        <p><strong>Opis:</strong> ${prop.description || '—'}</p>
        <p><strong>Szacowana cena:</strong> ${formatCurrency(prop.currentValue || prop.totalInvested || 0)}</p>
      </div>
    `;

    this.showModal(html);
  },

  openTradeModal(prop) {
    const pricePerBrick = Math.round((prop.currentValue || prop.totalInvested || 0) / Math.max(1, prop.bricksPurchased || 1));
    const html = `
      <div class="modal-header">
        <div class="modal-title">Kup cegiełki — ${prop.name}</div>
        <button class="modal-close" id="modal-close">✕</button>
      </div>
      <div>
        <p class="listing-sub">Cena za cegiełkę: <strong>${formatCurrency(pricePerBrick)}</strong></p>
        <div class="trade-row">
          <label>Ilość cegiełek</label>
          <input type="number" id="trade-qty" min="1" value="1" />
        </div>
        <div class="trade-row">
          <label>Wartość (automatycznie)</label>
          <input type="text" id="trade-total" readonly value="${formatCurrency(pricePerBrick)}" />
        </div>
        <div class="trade-row">
          <label>Wybierz rodzaj płatności</label>
          <select id="trade-method" class="filter-select">
            <option value="account">Przelew bankowy</option>
            <option value="card">Karta</option>
          </select>
        </div>
        <div class="trade-actions">
          <button id="trade-cancel" class="btn-left">Anuluj</button>
          <button id="trade-accept" class="btn-right">Akceptuj</button>
        </div>
      </div>
    `;

    this.showModal(html, () => {
      const qtyEl = document.getElementById('trade-qty');
      const totalEl = document.getElementById('trade-total');
      const cancelBtn = document.getElementById('trade-cancel');
      const acceptBtn = document.getElementById('trade-accept');

      const updateTotal = () => {
        const qty = parseInt(qtyEl.value) || 0;
        totalEl.value = formatCurrency(qty * pricePerBrick);
      };

      qtyEl.addEventListener('input', updateTotal);
      cancelBtn.addEventListener('click', () => this.closeModal());
      acceptBtn.addEventListener('click', () => {
        alert(`Zakupiono ${qtyEl.value} cegiełek w ${prop.name} za ${totalEl.value}`);
        this.closeModal();
      });
    });
  },

  showModal(html, onOpen) {
    this.modalRoot.innerHTML = html;
    this.modalBackdrop.style.display = 'flex';
    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal());
    if (typeof onOpen === 'function') onOpen();
  },

  closeModal() {
    this.modalBackdrop.style.display = 'none';
    this.modalRoot.innerHTML = '';
  }
};

// Ensure a single global `formatCurrency` to avoid duplicate-declaration errors
if (typeof window.formatCurrency === 'undefined') {
  window.formatCurrency = function(value) {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', maximumFractionDigits: 0 }).format(value);
  };
}

// Initialize event listeners for "Szczegóły" and "Kup cegiełki" buttons
function initLearnMoreButtons() {
  // Attach handlers by resolving the property using data-id (or title as fallback)
  document.querySelectorAll('.btn-left').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.listing-card');
      if (!card) return;
      const id = card.getAttribute('data-id');
      let property = null;
      if (id) property = MarketProperties.properties.find(p => String(p.id) === String(id));
      if (!property) {
        const titleEl = card.querySelector('.listing-title');
        const title = titleEl ? titleEl.textContent.trim() : null;
        property = MarketProperties.properties.find(p => p.name === title);
      }
      if (property) openLearnMoreModal(property);
      else console.warn('Property not found for card', card);
    });
  });

  document.querySelectorAll('.btn-right').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.listing-card');
      if (!card) return;
      const id = card.getAttribute('data-id');
      let property = null;
      if (id) property = MarketProperties.properties.find(p => String(p.id) === String(id));
      if (!property) {
        const titleEl = card.querySelector('.listing-title');
        const title = titleEl ? titleEl.textContent.trim() : null;
        property = MarketProperties.properties.find(p => p.name === title);
      }
      if (property) openBuyBricksModal(property);
      else console.warn('Property not found for card', card);
    });
  });
}

function openLearnMoreModal(prop) {
  const pricePerBrick = Math.round((prop.currentValue || prop.totalInvested) / Math.max(1, prop.bricksPurchased || 1));
  
  const html = `
    <div class="modal-header">
      <div class="modal-title">${prop.name}</div>
      <button class="modal-close" id="modal-close">✕</button>
    </div>
    <div class="modal-content">
      <div class="detail-section">
        <h3 class="detail-title">📍 Lokalizacja i typ</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Lokalizacja</span>
            <span class="detail-value">${prop.location}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Typ nieruchomości</span>
            <span class="detail-value">${prop.propertyType}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Powierzchnia</span>
            <span class="detail-value">${prop.area} m²</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Stan nieruchomości</span>
            <span class="detail-value">${prop.maintenanceStatus}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">💰 Informacje finansowe</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Cena rynkowa</span>
            <span class="detail-value">${formatCurrency(prop.currentValue || prop.totalInvested)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Ilość cegiełek</span>
            <span class="detail-value">${prop.bricksPurchased}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Cena za cegiełkę</span>
            <span class="detail-value">${formatCurrency(pricePerBrick)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Zysk roczny</span>
            <span class="detail-value" style="color: var(--positive);">${prop.yield}%</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">🏘️ Szczegóły wynajmu</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Typ najmu</span>
            <span class="detail-value">${prop.tenantType}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Data zakupu</span>
            <span class="detail-value">${prop.purchaseDate}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Inwestycja ogółem</span>
            <span class="detail-value">${formatCurrency(prop.totalInvested)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Obecna wartość</span>
            <span class="detail-value" style="color: var(--positive);">${formatCurrency(prop.currentValue)}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">📝 Opis nieruchomości</h3>
        <p class="detail-description">${prop.description}</p>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">⭐ Rekomendacja</h3>
        <div class="recommendation-box">
          <p>Ta nieruchomość oferuje <strong>${prop.yield}% rocznego zysku</strong> z wynajmu <strong>${prop.tenantType.toLowerCase()}</strong>. 
          ${prop.yield > 8 ? 'Wysoka rentowność!' : prop.yield > 6 ? 'Dobra rentowność.' : 'Stabilna inwestycja.'}</p>
        </div>
      </div>

      <div class="detail-actions">
        <button id="learn-close-btn" class="btn-cancel">Zamknij</button>
        <button id="learn-buy-btn" class="btn-primary">Kup cegiełki</button>
      </div>
    </div>
  `;

  showModalContent(html, () => {
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('learn-close-btn').addEventListener('click', closeModal);
    document.getElementById('learn-buy-btn').addEventListener('click', () => {
      closeModal();
      setTimeout(() => openBuyBricksModal(prop), 300);
    });
  });
}

function openBuyBricksModal(prop) {
  const pricePerBrick = Math.round(prop.currentBrickPrice || prop.initialBrickPrice || 100);
  
  const html = `
    <div class="modal-header">
      <div class="modal-title">Kup cegiełki — ${prop.name}</div>
      <button class="modal-close" id="modal-close">✕</button>
    </div>
    <div class="modal-content">
      <div class="detail-section">
        <h3 class="detail-title">🎯 Szczegóły transakcji</h3>
        <div class="trade-info">
          <p class="trade-info-item">
            <span>Nieruchomość:</span>
            <strong>${prop.name}</strong>
          </p>
          <p class="trade-info-item">
            <span>Cena za cegiełkę:</span>
            <strong>${formatCurrency(pricePerBrick)}</strong>
          </p>
          <p class="trade-info-item">
            <span>Zysk roczny:</span>
            <strong style="color: var(--positive);">${prop.yield}%</strong>
          </p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">📊 Konfiguracja zakupu</h3>
        <div class="trade-form">
          <div class="trade-row">
            <label for="trade-qty">Ilość cegiełek do kupienia</label>
            <input type="number" id="trade-qty" min="1" max="${prop.bricksPurchased}" value="1" />
          </div>

          <div class="trade-summary">
            <div class="summary-item">
              <span>Liczba cegiełek:</span>
              <strong id="qty-display">1</strong>
            </div>
            <div class="summary-item">
              <span>Cena jednostkowa:</span>
              <strong>${formatCurrency(pricePerBrick)}</strong>
            </div>
            <div class="summary-item" style="border-top: 1px solid var(--border); padding-top: 10px; margin-top: 10px;">
              <span style="font-weight: 600;">Kwota razem:</span>
              <strong id="total-display" style="font-size: 18px; color: var(--navy);">${formatCurrency(pricePerBrick)}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">💳 Metoda płatności</h3>
        <div class="payment-methods">
          <label class="payment-option">
            <input type="radio" name="payment" value="bank" checked />
            <span class="payment-label">Przelew bankowy</span>
            <span class="payment-desc">Darmowy transfer, 1-2 dni robocze</span>
          </label>
          <label class="payment-option">
            <input type="radio" name="payment" value="card" />
            <span class="payment-label">Karta kredytowa</span>
            <span class="payment-desc">Natychmiastowa transakcja, opłata 1.5%</span>
          </label>
          <label class="payment-option">
            <input type="radio" name="payment" value="wallet" />
            <span class="payment-label">Portfel BrickFlow</span>
            <span class="payment-desc">Bezzwrotnie z twojego konta</span>
          </label>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-title">📋 Podsumowanie</h3>
        <div class="confirmation-box">
          <p>Po potwierdzeniu zakupu:</p>
          <ul style="margin: 12px 0 0 20px; font-size: 13px;">
            <li>Stajesz się współwłaścicielem tej nieruchomości</li>
            <li>Otrzymujesz udział w przychodach z wynajmu</li>
            <li>Możesz sprzedać cegiełki na rynku wtórnym</li>
            <li>Zyski zostaną zaksięgowane na twoim koncie</li>
          </ul>
        </div>
      </div>

      <div class="detail-actions">
        <button id="trade-cancel" class="btn-cancel">Anuluj</button>
        <button id="trade-accept" class="btn-primary">Potwierdź zakup</button>
      </div>
    </div>
  `;

  showModalContent(html, () => {
    const qtyInput = document.getElementById('trade-qty');
    const qtyDisplay = document.getElementById('qty-display');
    const totalDisplay = document.getElementById('total-display');

    const updateTotal = () => {
      const qty = Math.max(1, Math.min(parseInt(qtyInput.value) || 1, prop.bricksPurchased));
      qtyInput.value = qty;
      qtyDisplay.textContent = qty;
      totalDisplay.textContent = formatCurrency(qty * pricePerBrick);
    };

    qtyInput.addEventListener('input', updateTotal);

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('trade-cancel').addEventListener('click', closeModal);
    document.getElementById('trade-accept').addEventListener('click', () => {
      const qty = parseInt(qtyInput.value) || 0;
      const method = document.querySelector('input[name="payment"]:checked').value;
      // Execute market-order at current brick price (no price impact)
      const result = Market.recordTrade(prop.id, qty, pricePerBrick);
      if (result && result.success) {
        const total = formatCurrency(result.total);
        alert(`✅ Transakcja potwierdzona!\n\nZakupiono: ${qty} cegiełek\nNieruchomość: ${prop.name}\nKwota: ${total}\nMetoda: ${method}\n\nCegiełki zostały dodane do Twojego portfela!`);
      } else {
        alert('Wystąpił błąd podczas realizacji transakcji. Spróbuj ponownie.');
      }
      closeModal();
    });
  });
}

function showModalContent(html, onOpen) {
  const modal = document.getElementById('modal-root');
  modal.innerHTML = html;
  const backdrop = document.getElementById('modal-backdrop');
  backdrop.style.display = 'flex';
  if (typeof onOpen === 'function') onOpen();
}

function closeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  backdrop.style.display = 'none';
  document.getElementById('modal-root').innerHTML = '';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof Market !== 'undefined' && typeof Market.init === 'function') {
      Market.init();
      initLearnMoreButtons();
    }
  });
} else {
  if (typeof Market !== 'undefined' && typeof Market.init === 'function') {
    Market.init();
    initLearnMoreButtons();
  }
}

