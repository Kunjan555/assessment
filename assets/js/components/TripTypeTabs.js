/**
 * TripTypeTabs Component
 * Trip type selection tabs (Round trip, One way, Multi-city)
 */

class TripTypeTabs extends BaseComponent {
  constructor(containerId, onChange) {
    super(document.getElementById(containerId));
    this.state = { active: 'roundtrip' };
    this.onChange = onChange;
  }

  template() {
    const types = [
      { value: 'roundtrip', label: 'Round trip' },
      { value: 'oneway', label: 'One way' },
      { value: 'multicity', label: 'Multi-city' }
    ];

    return types.map(({ value, label }) => `
      <button 
        class="ff-tabs__btn${this.state.active === value ? ' active' : ''}" 
        data-trip="${value}" 
        type="button"
        aria-pressed="${this.state.active === value}"
        aria-label="Select ${label}"
      >
        ${label}
      </button>
    `).join('');
  }

  bindEvents() {
    if (!this.el) return;
    
    this.el.querySelectorAll('.ff-tabs__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tripType = btn.dataset.trip;
        this.setState({ active: tripType });
        
        if (typeof this.onChange === 'function') {
          this.onChange(tripType);
        }
      });
    });
  }
}
