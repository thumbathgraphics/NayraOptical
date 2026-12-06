# Nayra Opticals - Luxury Eyewear & Comprehensive Vision Care Website

A modern, high-performance, mobile-first responsive website designed for **Nayra Opticals**, an optical shop and clinical optometry practice. Built using clean, semantic HTML5, modern CSS3 (with CSS Custom Properties, Flexbox, CSS Grid, and fluid responsive design), and vanilla JavaScript.

---

## 🌟 Key Features

### 1. Dual Device Optimization (Mobile Phones & Desktop Computers)
- **Fluid Breakpoints**: Calibrated for mobile smartphones (320px–640px), phablets/tablets (641px–1023px), and desktop widescreen displays (1024px+).
- **Mobile Drawer & Quick-Action Bar**: Animated hamburger menu with full touch-friendly tap targets (minimum 44x44px adhering to WCAG standards) and a thumb-zone bottom bar on mobile phones.
- **Horizontal Swipeable Categories**: Category filter pills scroll smoothly on touch screens.
- **Adaptive Bottom-Sheet Modals**: Modals adjust seamlessly between bottom sheets on mobile phones and centered dialogues on desktop.

### 2. Interactive Eyewear Catalog & Try-On Booking
- **Diverse Frame Shapes**: Classic Square, Round, Teardrop Aviator, Cat-Eye, and Geometric Hexagonal.
- **Dynamic Color Switcher**: Real-time vector SVG rendering updates frame acetate and rim colors (Matte Obsidian, Havana Tortoise, Japanese Titanium, etc.) with zero image lag.
- **Quick View & Lens Estimator**: Inspect frame dimensions, swap colorways, and estimate total pricing with lens upgrades before visiting the store.
- **Book In-Store Try-On**: Jump directly from any frame card or quick-view dialog to schedule an in-store styling & try-on session.
- **Filter & Sort Engine**: Filter by Frame Shape, Category (Eyeglasses, Sunglasses, Blue-Light Blocking, Titanium), Gender (Unisex, Men, Women), and Sort by Price or Rating.
- **Instant Search Bar**: Live auto-complete search in the header matching frame styles, colors, materials, and categories.

### 3. Smart Face Shape & Style Advisor
- Interactive 3-step styling quiz:
  1. Select face silhouette (Oval, Round, Square, Heart, Diamond).
  2. Choose preferred aesthetic (Minimalist, Bold & Statement, Vintage Retro, Executive).
  3. Generates tailored optical recommendations explaining why specific silhouettes complement facial geometry.

### 4. Interactive Precision Lens Studio
- Real-time interactive lens simulator showcasing:
  - High-Clarity Single Vision (Anti-Reflective & Scratch Resistant)
  - Nayra BlueGuard™ Filter (Screen strain defense)
  - Transitions® Light-Intelligent Photochromic (Clear indoors, dark outdoors)
  - Nayra HD Digital Progressive (Multi-focal seamless corridor)
- Dynamic price estimates and coating breakdowns.

### 5. Clinical Eye Exam Online Booking & Rx Guide
- Multi-service selector (Comprehensive Adult Exam, Contact Lens Fitting, Prescription Renewal, Dry Eye Therapy, Pediatric Vision, Frame Styling Consultation).
- Optometrist selection (Chief Optometrist Dr. Elena Nayra, Dr. Julian Ross, Dr. Maya Patel).
- Real-time interactive time slot picker (Morning, Afternoon, Evening).
- Form validation and instant booking confirmation dialogue with unique appointment reference IDs (`#NAYRA-EX-XXXX`).
- Explanatory modal decoding optical prescription abbreviations (OD, OS, SPH, CYL, AXIS, ADD, PD).

### 6. Brand Story & Trust Signals
- Optometrist credentials, fellowship distinctions, and clinical background.
- Direct Vision Insurance billing indicators (VSP, EyeMed, Davis Vision, FSA/HSA).
- Verified patient reviews and 5-star ratings.
- Interactive FAQ accordion for walk-in policy, turnaround times, and lens replacement.
- Store locator, hours of operation, and direct inquiry form.

---

## 📁 Project Structure

```text
nayra-opticals/
├── index.html        # Semantic HTML5 markup, accessibility, and SEO meta tags
├── styles.css        # Responsive stylesheet with design tokens, animations, and media queries
├── script.js         # Vanilla JavaScript application logic (catalog, quick view, quiz, booking)
└── README.md         # Documentation and guide
```

---

## 🚀 How to Run & View

Because Nayra Opticals is built purely on native web standards (HTML5, CSS3, ES6 JavaScript) without heavyweight node dependencies or complex build steps:

1. **Directly in Browser**:
   - Double-click `index.html` to open it in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.
2. **Local Development Server (Optional)**:
   - If using VS Code: Right-click `index.html` and click **"Open with Live Server"**.
   - Or using Python:
     ```bash
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000` in your browser.

---

## 📱 Testing Responsiveness

To inspect mobile viewports:
1. Open `index.html` in your browser.
2. Press `F12` or `Ctrl + Shift + I` (on Windows) / `Cmd + Option + I` (on Mac) to open DevTools.
3. Toggle Device Toolbar (`Ctrl + Shift + M`).
4. Test on various devices:
   - **iPhone SE / 12 / 14 / 15** (375px–390px)
   - **Samsung Galaxy S20 / S22 / Pixel 7** (360px–412px)
   - **iPad / Tablets** (768px–1024px)
   - **Laptop & Desktop Displays** (1280px–1920px)

---

## 🎨 Brand Design Tokens

| Token | Hex Value | Role |
| :--- | :--- | :--- |
| **Primary Navy/Obsidian** | `#0B0F19` | Headers, brand typography, primary buttons |
| **Champagne Gold** | `#C99A5E` | Brand accent, badges, ratings, highlights |
| **Clinical Teal** | `#0D9488` | Health badges, optometrist certifications |
| **Background Surface** | `#F8FAFC` & `#FFFFFF` | Clean, high-legibility canvas |
| **Muted Slate** | `#64748B` | Secondary details, frame dimensions, specifications |

---

&copy; 2026 Nayra Opticals Inc. All rights reserved. Precision Vision • Artisanal Design.
