/**
 * BaseComponent
 * Base class for all JavaScript components
 */
class BaseComponent {
  constructor(container, props = {}) {
    this.el = typeof container === 'string' ? document.querySelector(container) : container;
    this.props = { ...props };
    this.state = {};
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this._render();
  }

  template() { return ''; }
  bindEvents() {}
  onMount() {}

  _render() {
    if (!this.el) return;
    this.el.innerHTML = this.template();
    this.bindEvents();
  }

  mount() {
    this._render();
    this.onMount();
    return this;
  }
}
