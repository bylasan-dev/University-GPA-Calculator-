# GPA Tracker — Al al-Bayt University
> A premium, production-ready GPA Calculator built with HTML5 · CSS3 · Vanilla JavaScript

![GPA Tracker Preview](assets/images/preview.png)

---

## ✨ Features

| Category | Features |
|---|---|
| **Academics** | Unlimited semesters & courses · Semester GPA · Cumulative GPA · Earned / Failed credits · Academic standing · Letter grade |
| **Analytics** | GPA progression chart · Grade distribution chart · Credits per semester chart · Animated arc meter |
| **Goals** | Target GPA calculator · Expected GPA estimator · Graduation progress tracker · Academic standing display |
| **Data** | Auto-save (LocalStorage) · Export PDF · Export Excel · Import JSON · Print |
| **UX** | Dark / Light mode · Responsive (mobile-first) · Toast notifications · Confirmation dialogs · Animated counters · Global search · Keyboard shortcuts |

---

## 📁 Project Structure

```
/
├── index.html          # Main HTML (semantic, SEO-friendly, ARIA)
├── style.css           # All styles (CSS variables, dark/light, responsive)
├── script.js           # All logic (modular, well-commented)
├── README.md           # This file
└── assets/
    ├── logo/           # Place your logo files here
    ├── icons/          # Custom icons (SVG preferred)
    └── images/         # Screenshots, preview images
```

---

## 🚀 Run Locally

No build step required. Just open the file:

```bash
# Option 1 — Direct open
open index.html

# Option 2 — Live Server (VS Code extension)
# Install "Live Server" extension, right-click index.html → "Open with Live Server"

# Option 3 — Python simple server
cd gpa-calculator
python3 -m http.server 8080
# Visit http://localhost:8080
```

---

## 🌐 Deploy on GitHub Pages

1. Push the project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: GPA Tracker"
   git remote add origin https://github.com/YOUR_USERNAME/gpa-tracker.git
   git push -u origin main
   ```

2. Go to **Repository → Settings → Pages**

3. Under **Source**, select **`main` branch** → `/root` folder → **Save**

4. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/gpa-tracker/
   ```

---

## 🎨 Customize Colors

All colors are defined as CSS variables at the top of `style.css`.

```css
/* style.css — Dark Theme */
[data-theme="dark"] {
  --bg-app:      #080c18;   /* Main background */
  --bg-surface:  #0d1221;   /* Sidebar / topbar */
  --text-primary: #f1f5f9;  /* Primary text */
  --text-accent:  #60a5fa;  /* Accent / links */
}

/* Primary gradient (buttons, badges, active nav) */
:root {
  --grad-primary: linear-gradient(135deg, #2563eb 0%, #6366f1 100%);
}
```

To change the primary blue to green:
```css
:root {
  --grad-primary: linear-gradient(135deg, #16a34a 0%, #22c55e 100%);
  --blue-600: #16a34a;
  --blue-400: #4ade80;
}
```

---

## 🖼️ Replace the Logo

The logo is an inline SVG in `index.html` inside `.sidebar-brand`:

```html
<svg width="32" height="32" viewBox="0 0 32 32" ...>
  <!-- Replace this SVG with your own logo -->
</svg>
```

Or swap it for an image:
```html
<img src="assets/logo/logo.png" alt="University Logo" width="32" height="32" />
```

Also update:
```html
<span class="brand-name">GPA Tracker</span>
<span class="brand-sub">Al al-Bayt University</span>
```

---

## 🎓 Change the Grading System

The entire grading system is defined in **one place** at the top of `script.js`:

```js
const GRADING_CONFIG = {
  universityName: 'Al al-Bayt University',
  maxGPA: 4.0,
  requiredGraduationCredits: 132,

  grades: [
    { letter: 'A+', label: 'A+ (Excellent)',    points: 4.0, passing: true,  color: '#22c55e' },
    { letter: 'A',  label: 'A  (Excellent)',     points: 4.0, passing: true,  color: '#22c55e' },
    { letter: 'B+', label: 'B+ (Very Good)',     points: 3.5, passing: true,  color: '#4ade80' },
    // ...add or remove grades freely
    { letter: 'F',  label: 'F  (Fail)',          points: 0.0, passing: false, color: '#ef4444' },
  ],

  standing: [
    { min: 3.75, max: 4.00, label: "President's List", desc: '...', color: '#22c55e' },
    // ...adjust thresholds as needed
  ],
};
```

### Common Grading Systems

**Jordan (4.0 scale) — already configured for Al al-Bayt**

**US Standard:**
```js
grades: [
  { letter: 'A',  points: 4.0, passing: true },
  { letter: 'A-', points: 3.7, passing: true },
  { letter: 'B+', points: 3.3, passing: true },
  { letter: 'B',  points: 3.0, passing: true },
  { letter: 'B-', points: 2.7, passing: true },
  { letter: 'C+', points: 2.3, passing: true },
  { letter: 'C',  points: 2.0, passing: true },
  { letter: 'D',  points: 1.0, passing: true },
  { letter: 'F',  points: 0.0, passing: false },
]
```

**5.0 scale:**
```js
maxGPA: 5.0,
grades: [
  { letter: 'A+', points: 5.0, passing: true },
  { letter: 'A',  points: 4.75, passing: true },
  // etc.
]
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + K` | Focus global search |
| `Ctrl/Cmd + N` | Add new semester |
| `Escape` | Close any open modal |

---

## ♿ Accessibility

- All interactive elements have `aria-label` attributes
- Dialogs use `role="dialog"` and `aria-modal="true"`
- Toast notifications use `aria-live="polite"`
- Tables have proper `scope` attributes
- Color is never the sole indicator (icons + text alongside)
- Focus order follows visual reading order

---

## 🧩 Dependencies (CDN — no install needed)

| Library | Version | Purpose |
|---|---|---|
| [Chart.js](https://chartjs.org) | 4.4.0 | All charts |
| [jsPDF](https://github.com/parallax/jsPDF) | 2.5.1 | PDF export |
| [jsPDF AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) | 3.7.1 | PDF tables |
| [SheetJS (xlsx)](https://sheetjs.com) | 0.18.5 | Excel export |
| [Font Awesome](https://fontawesome.com) | 6.5.0 | Icons |
| [Google Fonts (Inter + JetBrains Mono)](https://fonts.google.com) | — | Typography |

All dependencies load from CDN — no `npm install` needed.

---

## 🛠️ Browser Support

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

*Built with ❤️ for Al al-Bayt University students.*
