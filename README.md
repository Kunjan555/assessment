# FlightFinder

A professional, production-ready flight booking application built with HTML5, CSS3/SCSS, Bootstrap 5, and Vanilla JavaScript.

## 🚀 Features

- **Responsive Design** — Mobile-first approach, works seamlessly on all devices
- **Accessible** — WCAG 2.1 AA compliant with keyboard navigation, ARIA labels, and screen reader support
- **Modern UI** — Clean, professional interface with aviation-themed aesthetics
- **Cross-browser Compatible** — Tested on Chrome, Firefox, Safari, and Edge
- **Performance Optimized** — Lazy loading, minimal dependencies, fast load times
- **Semantic HTML** — Proper heading hierarchy and landmark regions

## 📁 Project Structure

```
/
├── index.html              # Home page with flight search
├── results.html            # Search results listing page
├── assets/
│   ├── css/
│   │   ├── main.css        # Compiled CSS
│   │   └── main.min.css    # Minified CSS
│   ├── scss/               # SCSS source files
│   │   ├── main.scss       # Main entry point
│   │   ├── abstracts/      # Variables, mixins, functions
│   │   ├── base/           # Reset, typography, utilities
│   │   ├── components/     # Buttons, forms, cards, etc.
│   │   ├── molecules/      # Complex composite components
│   │   └── layout/         # Page layout components
│   └── js/
│       ├── main.js         # Main JavaScript entry
│       ├── components/     # Reusable JS components
│       ├── pages/          # Page-specific scripts
│       └── utils/          # Helper functions
├── docs/
│   └── UX_DOCUMENTATION.md # Design decisions & accessibility
└── README.md
```

## 🎨 Design System

### Color Palette

- **Primary**: #0066cc (Trust, professionalism)
- **Success**: #059669 (Confirmation, non-stop flights)
- **Warning**: #f59e0b (Attention, connecting flights)
- **Neutral**: #0f1419, #5c6873, #d4dce5

### Typography

- **Font Family**: Inter (Google Fonts)
- **Sizes**: 12px–36px scale
- **Weights**: 400 (Normal), 500 (Medium), 600 (Semibold)

### Spacing

- **Base Unit**: 4px
- **Scale**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px

### Components

- Buttons (Primary, Secondary, Outline, Ghost)
- Forms (Input, Select, Checkbox, Radio, Switch)
- Cards (Standard, Flight, Stats, Empty State)
- Navigation (Navbar, Summary Bar)
- Filters (Sidebar, Mobile Offcanvas)

## 🛠️ Development

### Prerequisites

- Node.js 16+ (for SCSS compilation)
- Modern web browser

### Setup

```bash
# Clone repository
git clone [repository-url]
cd flightfinder

# Install dependencies (for SCSS compilation)
npm install -g sass

# Compile SCSS
sass assets/scss/main.scss assets/css/main.css

# Minify CSS
sass assets/scss/main.scss assets/css/main.min.css --style=compressed

# Or watch for changes
sass --watch assets/scss/main.scss:assets/css/main.css
```

### Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then visit http://localhost:8000

## ♿ Accessibility Features

### Keyboard Navigation

- **Tab** — Navigate through interactive elements
- **Enter/Space** — Activate buttons and links
- **Escape** — Close dropdowns and modals
- **Arrow Keys** — Navigate within components

### Screen Reader Support

- Semantic HTML with proper landmark regions (`<header>`, `<main>`, `<nav>`, etc.)
- ARIA labels for all interactive elements
- Live regions for dynamic content announcements
- Descriptive alt text for all images and icons
- Skip navigation link for quick access to main content

### Visual Accessibility

- **Color Contrast**: All text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
- **Focus Indicators**: Visible 3px outline on all focusable elements
- **Responsive Text**: Scales properly up to 200% zoom
- **No Color-Only Information**: Icons and text labels complement color coding

### Form Accessibility

- Proper `<label>` elements for all inputs
- Required field indicators
- Clear error messages with `aria-invalid` and `aria-describedby`
- Logical tab order

## 🌐 Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |

## 📱 Responsive Breakpoints

- **xs**: 0-575px (Mobile)
- **sm**: 576-767px (Large Mobile)
- **md**: 768-991px (Tablet)
- **lg**: 992-1199px (Desktop)
- **xl**: 1200-1399px (Large Desktop)
- **xxl**: 1400px+ (Extra Large Desktop)

## 🧪 Testing

### Manual Testing Checklist

- [ ] All pages load without errors
- [ ] Forms validate correctly
- [ ] Buttons and links work
- [ ] Responsive design on mobile, tablet, desktop
- [ ] Keyboard navigation works
- [ ] Screen reader compatibility (NVDA, JAWS, VoiceOver)
- [ ] Color contrast meets WCAG AA
- [ ] Cross-browser compatibility

### Automated Testing

- Run Lighthouse audit (Accessibility score 95+)
- Validate HTML with W3C Validator
- Check CSS with CSS Validator

## 👥 Credits

Built with:

- [Bootstrap 5.3](https://getbootstrap.com/)
- [Inter Font](https://fonts.google.com/specimen/Inter)
- [Feather Icons](https://feathericons.com/) (SVG icons)

---

**Version**: 1.0.0
**Last Updated**: May 16, 2026
