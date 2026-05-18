/**
 * Home Page JavaScript
 * Flight search form functionality
 */

(function() {
  'use strict';

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Initialize trip type tabs
    const tripTabs = new TripTypeTabs('tripTabs', handleTripTypeChange);
    tripTabs.mount();

    // Initialize passenger picker
    const paxPicker = new PassengerPicker('paxTrigger', 'paxDropdown', 'paxLabel');
    paxPicker.mount();

    // Attach passenger picker trigger
    const paxTrigger = document.getElementById('paxTrigger');
    if (paxTrigger) {
      paxTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        paxPicker.toggleDropdown();
      });
    }

    // Swap airports button
    const swapBtn = document.getElementById('swapBtn');
    if (swapBtn) {
      swapBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const fromSelect = document.getElementById('selFrom');
        const toSelect = document.getElementById('selTo');
        
        if (fromSelect && toSelect) {
          const temp = fromSelect.value;
          fromSelect.value = toSelect.value;
          toSelect.value = temp;
          
          // Animate the button
          this.style.transform = 'rotate(180deg)';
          setTimeout(() => {
            this.style.transform = '';
          }, 300);
        }
      });
    }

    // Search form submission
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
      searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSearchSubmit(tripTabs, paxPicker);
      });
    }

    // Trip type change handler
    function handleTripTypeChange(type) {
      const retCol = document.getElementById('retCol');
      const detailsRow = document.getElementById('detailsRow');
      
      if (type !== 'roundtrip') {
        retCol.style.display = 'none';
      } else {
        retCol.style.display = '';
      }
    }

    // Search submit handler
    function handleSearchSubmit(tripTabs, paxPicker) {
      const fromSelect = document.getElementById('selFrom');
      const toSelect = document.getElementById('selTo');
      const depDate = document.getElementById('depDate');
      const retDate = document.getElementById('retDate');
      const searchBtn = document.getElementById('searchBtn');

      if (!fromSelect || !toSelect) return;

      const from = fromSelect.value;
      const to = toSelect.value;

      // Validation
      if (from === to) {
        alert('Please choose different airports for departure and arrival.');
        return;
      }

      if (!depDate.value) {
        alert('Please select a departure date.');
        return;
      }

      // Show loading state
      searchBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Searching…';
      searchBtn.disabled = true;

      // Build query params
      const params = new URLSearchParams({
        from: from,
        to: to,
        dep: depDate.value,
        ret: tripTabs.state.active === 'roundtrip' && retDate ? retDate.value : '',
        adults: paxPicker.state.adults,
        children: paxPicker.state.children,
        infants: paxPicker.state.infants,
        cls: paxPicker.state.cabin
      });

        window.location.href = 'results.html?' + params.toString();
    }
  }

})();
