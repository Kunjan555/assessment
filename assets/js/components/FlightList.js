/**
 * FlightList Component
 * Renders and manages flight result cards
 */

class FlightList extends BaseComponent {
  constructor(containerId, flights) {
    super(document.getElementById(containerId));
    this.allFlights = flights;
    this.state = { flights: [...flights] };
  }

  template() {
    if (!this.state.flights || this.state.flights.length === 0) {
      return `
        <div class="ff-empty-state" role="status">
          <div class="ff-empty-state__icon" aria-hidden="true">✈</div>
          <h2 class="ff-empty-state__title">No flights match your filters</h2>
          <p class="ff-empty-state__text">Try adjusting or clearing the active filters</p>
        </div>`;
    }

    const cheapest = Math.min(...this.state.flights.map(f => f.price));
    return this.state.flights
      .map(flight => this.renderFlightCard(flight, flight.price === cheapest))
      .join('');
  }

  renderFlightCard(f, isBest) {
    const stopsHTML = f.stops === 0
      ? '<span class="ff-badge--nonstop">Non-stop</span>'
      : `<span class="ff-badge--stop">${f.stops} Stop${f.stops > 1 ? 's' : ''}</span>`;

    const amenities = [
      f.wifi ? `<svg class="ff-flight-card__amenity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Wi-Fi available"><title>Wi-Fi available</title><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>` : '',
      f.meal ? `<svg class="ff-flight-card__amenity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Meal included"><title>Meal included</title><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>` : ''
    ].filter(Boolean).join('');

    return `
    <article class="ff-flight-card${isBest ? ' ff-flight-card--best' : ''}" role="article" aria-label="${f.airline} flight from ${f.depCode} to ${f.arrCode}">
      ${isBest ? '<div class="ff-flight-card__badge" aria-label="Best value flight">Best Value</div>' : ''}

      <div class="row g-0 align-items-center" style="${isBest ? 'margin-top:0.5rem' : ''}">
        
        <!-- Departure/Route/Arrival -->
        <div class="col-12 col-md">
          <div class="d-flex align-items-center justify-content-between">
            
            <!-- Departure -->
            <div>
              <div class="ff-flight-card__time">${f.dep}</div>
              <div class="ff-flight-card__code">${f.depCode}</div>
              <div class="ff-flight-card__city d-none d-sm-block">${f.depCity}</div>
            </div>

            <!-- Route line -->
            <div class="ff-route-line flex-grow-1 mx-3">
              <div class="ff-route-line__dur">${f.dur}</div>
              <div class="ff-route-line__bar" aria-hidden="true">
                <svg class="ff-route-line__plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4c-2 0-4 1-4 1L8 8.5 4.8 7.1C4.3 6.9 3.8 7 3.4 7.3L1.6 9c-.4.4-.4 1 0 1.4L8 14l-4 4 1 3 3-1 4-6 3.5 6.5c.4.4 1 .4 1.4 0l1.7-1.7c.4-.4.5-.9.2-1.3z"/>
                </svg>
              </div>
              <div class="ff-route-line__stops">${stopsHTML}</div>
            </div>

            <!-- Arrival -->
            <div class="text-end">
              <div class="ff-flight-card__time">${f.arr}</div>
              <div class="ff-flight-card__code">${f.arrCode}</div>
              <div class="ff-flight-card__city d-none d-sm-block">${f.arrCity}</div>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="col-12 d-md-none"><hr class="ff-flight-card__divider"/></div>
        <div class="col-auto d-none d-md-flex ff-flight-card__divider mx-3" style="width:1px;height:80px;"></div>

        <!-- Airline + Price + CTA -->
        <div class="col-12 col-md-auto">
          <div class="d-flex align-items-center justify-content-between justify-content-md-end gap-3">
            <div>
              <div class="ff-flight-card__code">${f.airline}</div>
              <div class="ff-flight-card__city">${f.code}</div>
              ${amenities ? `<div class="d-flex gap-2 mt-1" aria-label="Amenities">${amenities}</div>` : ''}
            </div>
            <div class="text-end">
              <div class="ff-flight-card__price" aria-label="Price per person">$${f.price}</div>
              <div class="ff-flight-card__price-sub">per person</div>
              <button class="ff-btn ff-btn--primary ff-select-btn mt-2" data-id="${f.id}" aria-label="Select ${f.airline} flight for $${f.price}">
                Select
              </button>
            </div>
          </div>
        </div>

      </div>
    </article>`;
  }

  bindEvents() {
    if (!this.el) return;

    this.el.querySelectorAll('.ff-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const flight = this.allFlights.find(f => f.id === +btn.dataset.id);
        if (flight) {
          this.onFlightSelect(flight);
        }
      });
    });
  }

  onFlightSelect(flight) {
    alert(
      `Selected: ${flight.airline} ${flight.code}\n` +
      `${flight.depCode} → ${flight.arrCode} · ${flight.dep} – ${flight.arr}\n` +
      `$${flight.price} per person\n\n` +
      `(In a full application, this would proceed to checkout)`
    );
  }
}
