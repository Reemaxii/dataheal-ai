# DataHeal AI - Intelligent Semantic Correction

![DataHeal AI](assets/logo.svg)

A professional demo website for DataHeal AI - an intelligent semantic correction system for survey data.

## 🎯 Project Overview

DataHeal AI is an AI-powered tool that:
- Analyzes survey files (50-100 records)
- Detects logical and contextual inconsistencies
- Suggests intelligent corrections
- Provides confidence scores before and after correction
- Shows data quality improvement metrics

## 📁 Project Structure

```
DataHeal-AI/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # JavaScript functionality
├── assets/
│   ├── logo.svg        # SVG logo (fallback)
│   └── logo.png        # PNG logo (place your logo here)
└── README.md           # This file
```

## 🚀 Getting Started

1. **Open the website:**
   - Simply open `index.html` in your web browser
   - Or use a local server (VS Code Live Server, Python's http.server, etc.)

2. **Add your logo:**
   - Replace `assets/logo.png` with your actual logo file
   - The SVG fallback will be used if PNG is not found

## 🎨 Color Palette

Colors are extracted from the logo:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#1E3A5F` | Main headings, navbar |
| Secondary Teal | `#2DD4BF` | Accents, buttons, highlights |
| Light Teal | `#5EEAD4` | Hover states |
| Dark Blue | `#152A45` | Darker backgrounds |

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, Flexbox, Grid
- **JavaScript** (Vanilla) - Interactions and animations
- **Font Awesome** - Icons
- **Google Fonts** - Inter font family

## 📱 Features

- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Smooth animations and transitions
- ✅ File upload with drag & drop
- ✅ Mock data simulation
- ✅ Progress animations
- ✅ Interactive results table
- ✅ Clean and professional UI

## 📄 Website Sections

1. **Navbar** - Logo, navigation links
2. **Hero Section** - Main headline, description, CTA button
3. **How It Works** - 3-step process with icons
4. **Upload Section** - Drag & drop file upload
5. **Results Section** - Data analysis results with:
   - Statistics cards
   - Quality score comparison
   - Detailed corrections table
6. **About Section** - Project description and features
7. **Footer** - Links and copyright

## 🔧 Customization

### Change Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-blue: #1E3A5F;
    --secondary-teal: #2DD4BF;
    /* ... */
}
```

### Modify Mock Data
Edit the `mockResults` array in `js/main.js`:
```javascript
const mockResults = [
    {
        record: 1,
        field: "Age",
        original: "150",
        corrected: "50",
        confidenceBefore: 12,
        confidenceAfter: 95,
        status: "corrected"
    },
    // Add more...
];
```

## 📝 License

© 2026 DataHeal AI. All rights reserved.

---

**Note:** This is a frontend demo. No backend functionality is included.
