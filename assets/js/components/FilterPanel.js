/**
 * FilterPanel Component
 * Renders flight filters (price, stops, airlines, amenities)
 */

class FilterPanel extends BaseComponent {
  constructor(containerId) {
    super(document.getElementById(containerId));
    this.state = { maxPrice: 450 };
  }

  checkboxGroup(sectionClass, title, items) {
    return `
    <div class="ff-filters__section ${sectionClass}">
      <h3 class="ff-filters__section-title">${title}</h3>
      ${items.map(({ val, label, count }) => `
        <label class="ff-filters__option">
          <input
            type="checkbox"
            value="${val}"
            class="filter-checkbox"
            aria-label="${label}${count ? ' (' + count + ' available)' : ''}"
          />
          <span class="ff-filters__option-label">${label}</span>
          ${count ? `<span class="ff-filters__option-count" aria-label="${count} flights">${count}</span>` : ''}
        </label>
      `).join('')}
    </div>`;
  }

  template() {
    return `
    <div class="ff-filters__section">
      <h3 class="ff-filters__section-title">Max Price</h3>
      <label for="priceSlider-${this.el.id}" class="ff-sr-only">Maximum price filter</label>
      <input
        type="range"
        class="ff-price-range"
        id="priceSlider-${this.el.id}"
        min="100"
        max="450"
        value="450"
        aria-valuemin="100"
        aria-valuemax="450"
        aria-valuenow="450"
        aria-label="Price range slider"
      />
      <div class="ff-price-labels" aria-live="polite">
        <span>$100</span>
        <span id="priceVal-${this.el.id}">Any price</span>
      </div>
    </div>

    ${this.checkboxGroup('fs-stops', 'Stops', [
      { val: '0', label: 'Non-stop', count: 4 },
      { val: '1', label: '1 Stop', count: 2 },
    ])}

    ${this.checkboxGroup('fs-time', 'Departure Time', [
      { val: 'morning', label: 'Morning (06:00–12:00)' },
      { val: 'afternoon', label: 'Afternoon (12:00–18:00)' },
      { val: 'evening', label: 'Evening (18:00+)' },
    ])}

    ${this.checkboxGroup('fs-airlines', 'Airlines', [
      { val: 'United Airlines', label: 'United Airlines' },
      { val: 'Delta Air Lines', label: 'Delta Air Lines' },
      { val: 'American Airlines', label: 'American Airlines' },
      { val: 'JetBlue Airways', label: 'JetBlue Airways' },
      { val: 'Southwest Airlines', label: 'Southwest Airlines' },
      { val: 'Alaska Airlines', label: 'Alaska Airlines' },
    ])}

    ${this.checkboxGroup('fs-amenities', 'Amenities', [
      { val: 'wifi', label: 'Wi-Fi' },
      { val: 'meal', label: 'Meal included' },
    ])}`;
  }
}
