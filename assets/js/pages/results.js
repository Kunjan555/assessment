/**
 * Results Page JavaScript
 * Handles flight filtering, sorting, and display
 */

(function() {
  'use strict';

  // ── Flight Data (Mock) ──
  const ALL_FLIGHTS = [
    {id:1, airline:"United Airlines", code:"UA 123", dep:"06:00", arr:"09:30", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"5h 30m", stops:0, price:247, wifi:true, meal:true},
    {id:2, airline:"Delta Air Lines", code:"DL 456", dep:"08:15", arr:"14:05", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"5h 50m", stops:0, price:289, wifi:true, meal:false},
    {id:3, airline:"American Airlines", code:"AA 789", dep:"10:30", arr:"19:45", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"9h 15m", stops:1, price:198, wifi:false, meal:false},
    {id:4, airline:"JetBlue Airways", code:"B6 321", dep:"13:00", arr:"16:20", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"5h 20m", stops:0, price:261, wifi:true, meal:false},
    {id:5, airline:"Southwest Airlines", code:"WN 654", dep:"15:45", arr:"22:30", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"6h 45m", stops:1, price:179, wifi:false, meal:false},
    {id:6, airline:"Alaska Airlines", code:"AS 987", dep:"18:00", arr:"21:10", depCode:"JFK", arrCode:"LAX", depCity:"John F. Kennedy Intl", arrCity:"Los Angeles Intl", dur:"5h 10m", stops:0, price:312, wifi:true, meal:true}
  ];

  let filteredFlights = [...ALL_FLIGHTS];
  let maxPrice = 450;

  // ── Components ──
  const flightList = new FlightList('flightList', ALL_FLIGHTS);
  const filterSidebar = new FilterPanel('filterSidebar');
  const filterOffcanvas = new FilterPanel('filterOffcanvasBody');

  // ── URL Params → Summary Bar ──
  const qp = new URLSearchParams(location.search);
  const pFrom = qp.get('from') || 'JFK';
  const pTo = qp.get('to') || 'LAX';
  const pDep = qp.get('dep') || '';
  const pRet = qp.get('ret') || '';
  const pAdults = parseInt(qp.get('adults') || '1');
  const pChildren = parseInt(qp.get('children') || '0');
  const pInfants = parseInt(qp.get('infants') || '0');
  const pPax = pAdults + pChildren + pInfants;
  const pCls = qp.get('cls') || 'Economy';

  document.getElementById('routeDisplay').textContent = pFrom + ' → ' + pTo;
  document.getElementById('metaDisplay').textContent = 
    (pDep || '') + (pRet ? ' – ' + pRet : '') +
    ' · ' + pPax + ' passenger' + (pPax > 1 ? 's' : '') + ' · ' + pCls;

  // ── Helper: Get Checked Values ──
  function getCheckedValues(selector) {
    return [...document.querySelectorAll(selector)]
      .filter(el => el.checked)
      .map(el => el.value);
  }

  // ── Filter Logic ──
  function applyFilters() {
    const stops = getCheckedValues('.fs-stops input[type=checkbox]');
    const airlines = getCheckedValues('.fs-airlines input[type=checkbox]');
    const times = getCheckedValues('.fs-time input[type=checkbox]');
    const wantWifi = getCheckedValues('.fs-amenities input[type=checkbox]').includes('wifi');
    const wantMeal = getCheckedValues('.fs-amenities input[type=checkbox]').includes('meal');

    filteredFlights = ALL_FLIGHTS.filter(f => {
      if (f.price > maxPrice) return false;
      if (stops.length && !stops.includes(String(f.stops))) return false;
      if (airlines.length && !airlines.includes(f.airline)) return false;
      if (wantWifi && !f.wifi) return false;
      if (wantMeal && !f.meal) return false;
      if (times.length) {
        const h = parseInt(f.dep.split(':')[0]);
        const slot = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
        if (!times.includes(slot)) return false;
      }
      return true;
    });

    sortFlights(document.getElementById('sortSelect').value, false);
  }

  // ── Sort Logic ──
  function sortFlights(method, doFilter = true) {
    if (doFilter) applyFilters();
    
    const sorted = [...filteredFlights];
    if (method === 'cheapest') sorted.sort((a,b) => a.price - b.price);
    if (method === 'fastest') sorted.sort((a,b) => parseInt(a.dur) - parseInt(b.dur));
    if (method === 'earliest') sorted.sort((a,b) => a.dep.localeCompare(b.dep));
    if (method === 'latest') sorted.sort((a,b) => b.dep.localeCompare(a.dep));

    flightList.setState({ flights: sorted });
    
    const count = sorted.length;
    document.getElementById('resultCount').textContent = 
      'Showing ' + count + ' of ' + ALL_FLIGHTS.length + ' flight' + (count !== 1 ? 's' : '');
    document.getElementById('applyFiltersBtnText').textContent = 
      'Show ' + count + ' flight' + (count !== 1 ? 's' : '');
  }

  // ── Price Range Handler ──
  function onPriceChange(val, panelId) {
    maxPrice = +val;
    const lbl = document.getElementById('priceVal-' + panelId);
    if (lbl) lbl.textContent = val >= 450 ? 'Any price' : 'Up to $' + val;
    
    // Sync both sliders
    document.querySelectorAll('.ff-price-range').forEach(s => s.value = val);
    document.querySelectorAll('[id^="priceVal-"]').forEach(l => {
      l.textContent = val >= 450 ? 'Any price' : 'Up to $' + val;
    });
    
    applyFilters();
  }

  // ── Clear All Filters ──
  function clearAll() {
    document.querySelectorAll('.filter-checkbox').forEach(i => i.checked = false);
    document.querySelectorAll('.ff-price-range').forEach(s => s.value = 450);
    document.querySelectorAll('[id^="priceVal-"]').forEach(l => l.textContent = 'Any price');
    maxPrice = 450;
    filteredFlights = [...ALL_FLIGHTS];
    flightList.setState({ flights: [...ALL_FLIGHTS] });
    document.getElementById('resultCount').textContent = 
      'Showing ' + ALL_FLIGHTS.length + ' of ' + ALL_FLIGHTS.length + ' flights';
    document.getElementById('applyFiltersBtnText').textContent = 
      'Show ' + ALL_FLIGHTS.length + ' flights';
  }

  // ── Initialize ──
  flightList.mount();
  filterSidebar.mount();
  filterOffcanvas.mount();

  // ── Event Listeners ──
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortFlights(e.target.value);
  });

  document.getElementById('clearAllBtn').addEventListener('click', clearAll);
  document.getElementById('clearAllMobileBtn').addEventListener('click', clearAll);

  // Attach filter change listeners
  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('filter-checkbox')) {
      applyFilters();
    }
  });

  // Attach price slider listeners
  document.querySelectorAll('.ff-price-range').forEach(slider => {
    slider.addEventListener('input', (e) => {
      onPriceChange(e.target.value, slider.id.replace('priceSlider-', ''));
    });
  });

  // Initial sort (cheapest first)
  sortFlights('cheapest', false);

})();
