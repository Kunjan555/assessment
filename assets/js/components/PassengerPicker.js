/**
 * PassengerPicker Component
 * Dropdown for selecting passengers and cabin class
 */

class PassengerPicker extends BaseComponent {
  constructor(triggerId, dropdownId, labelId) {
    super(document.getElementById(dropdownId));
    this.trigger = document.getElementById(triggerId);
    this.labelEl = document.getElementById(labelId);
    this.state = { adults: 1, children: 0, infants: 0, cabin: 'Economy' };
  }

  get total() {
    return this.state.adults + this.state.children + this.state.infants;
  }

  updateLabel() {
    if (this.labelEl) {
      const count = this.total;
      this.labelEl.textContent = `${count} Passenger${count > 1 ? 's' : ''} · ${this.state.cabin}`;
    }
  }

  template() {
    const { adults, children, infants, cabin } = this.state;
    
    const row = (key, label, sub, val, min) => `
      <div class="ff-pax-row">
        <div>
          <div class="ff-pax-row__name">${label}</div>
          <div class="ff-pax-row__sub">${sub}</div>
        </div>
        <div class="ff-pax-row__controls">
          <button 
            class="ff-stepper-btn" 
            data-pax="${key}" 
            data-dir="-1"
            type="button"
            ${val <= min ? ' disabled' : ''}
            aria-label="Decrease ${label.toLowerCase()}"
          >−</button>
          <span class="ff-stepper-val" aria-live="polite">${val}</span>
          <button 
            class="ff-stepper-btn" 
            data-pax="${key}" 
            data-dir="1"
            type="button"
            aria-label="Increase ${label.toLowerCase()}"
          >+</button>
        </div>
      </div>`;

    const cabinClasses = ['Economy', 'Premium Economy', 'Business', 'First Class'];

    return `
      ${row('adults', 'Adults', '12+ years', adults, 1)}
      ${row('children', 'Children', '2–11 years', children, 0)}
      ${row('infants', 'Infants', 'Under 2 years', infants, 0)}
      <div class="ff-pax-row" style="flex-direction:column;align-items:flex-start;gap:0.625rem;border-bottom:none">
        <div class="ff-pax-row__name">Cabin class</div>
        <div class="ff-class-pills">
          ${cabinClasses.map(cls => `
            <button 
              class="ff-class-pill${cabin === cls ? ' active' : ''}" 
              data-cls="${cls}"
              type="button"
              aria-pressed="${cabin === cls}"
              aria-label="Select ${cls}"
            >
              ${cls}
            </button>
          `).join('')}
        </div>
      </div>`;
  }

  bindEvents() {
    if (!this.el) return;

    // Stepper buttons
    this.el.querySelectorAll('.ff-stepper-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const key = btn.dataset.pax;
        const dir = parseInt(btn.dataset.dir);
        const min = key === 'adults' ? 1 : 0;
        const newValue = Math.max(min, this.state[key] + dir);

        this.setState({ [key]: newValue });
        this.updateLabel();
      });
    });

    // Cabin class pills
    this.el.querySelectorAll('.ff-class-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        this.setState({ cabin: btn.dataset.cls });
        this.updateLabel();
      });
    });
  }

  toggleDropdown() {
    if (!this.el || !this.trigger) return;

    const isOpen = this.el.classList.toggle('show');
    this.trigger.classList.toggle('open', isOpen);
    this.trigger.setAttribute('aria-expanded', isOpen);
  }

  mount() {
    super.mount();

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!this.el || !this.trigger) return;

      const fieldWrap = this.el.closest('.ff-field__wrap');
      const clickedInside = fieldWrap && fieldWrap.contains(e.target);
      
      if (!clickedInside) {
        this.el.classList.remove('show');
        this.trigger.classList.remove('open');
        this.trigger.setAttribute('aria-expanded', 'false');
      }
    });

    return this;
  }
}
