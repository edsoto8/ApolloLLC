# Legal Support Services Website

A professional, mobile-friendly business website for Pennsylvania-based legal support, translation, marriage officiation, immigration assistance, and accounting services.

## ⚠️ Important Legal Notice

This website is designed for a business that is **NOT a law firm** and does **NOT provide legal advice**. All services are limited to document preparation, administrative support, translation assistance, and referrals.

## 🚀 Quick Start

### 1. Customize Your Business Information

Open `script.js` and edit the `CONFIG` object at the top of the file:

```javascript
const CONFIG = {
    // Business Information
    LLC_NAME: "Your Legal Support Services LLC",
    PHONE_NUMBER: "(XXX) XXX-XXXX",
    EMAIL_ADDRESS: "info@yourbusiness.com",
    BUSINESS_ADDRESS: "West Chester, PA 19380",
    
    // Supported Languages
    SUPPORTED_LANGUAGES: [
        "English",
        "Spanish",
        "Portuguese",
        // Add more languages as needed
    ],
    
    // Service Areas
    SERVICE_AREAS: [
        "Philadelphia",
        "Chester County",
        // Add more cities/regions
    ]
};
```

### 2. Test Locally

Simply open `index.html` in your web browser to view the website. No build process or server required!

### 3. Deploy Your Website

This is a static website that can be deployed to any web hosting service. Here are some popular free options:

#### Option A: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files (index.html, styles.css, script.js)
3. Go to Settings > Pages
4. Select your main branch as the source
5. Your site will be live at `https://yourusername.github.io/repository-name`

#### Option B: Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site will be live instantly with a free subdomain
4. Optional: Connect a custom domain

#### Option C: Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Import your project from GitHub or upload files
3. Your site will be deployed automatically

#### Option D: Traditional Web Hosting
1. Purchase hosting from any provider (GoDaddy, Bluehost, HostGator, etc.)
2. Upload files via FTP to your public_html directory
3. Access your site at your domain

## 📋 Features

### Core Functionality
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Fast loading (no frameworks, minimal JavaScript)
- ✅ SEO-friendly semantic HTML
- ✅ Accessible design with proper ARIA labels
- ✅ Clean, professional design

### Sections Included
1. **Hero Section** - Eye-catching headline with clear call-to-action
2. **Services Section** - Six service cards (Translation, Marriage Officiation, Document Support, Immigration, Accounting, Notary)
3. **Service Area Section** - Geographic coverage information
4. **About Section** - Business overview with key features
5. **How It Works** - 3-step process explanation
6. **Testimonials** - Client reviews (easy to customize)
7. **FAQ Section** - Accordion-style frequently asked questions
8. **Contact Section** - Contact form with validation
9. **Footer** - Business info and legal disclaimer

### Interactive Features
- Mobile-friendly navigation menu
- FAQ accordion (expand/collapse)
- Contact form with client-side validation
- Smooth scrolling navigation
- Mailto functionality for form submissions

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --color-primary: #1e3a5f;      /* Main brand color */
    --color-accent: #3182ce;       /* Accent/button color */
    /* Modify other colors as needed */
}
```

### Update Content
All content is in `index.html`. Search for the section you want to update and edit the text directly.

### Add/Remove Languages
Edit the `SUPPORTED_LANGUAGES` array in `script.js`. Changes appear automatically in the Services and FAQ sections.

### Add/Remove Service Areas
Edit the `SERVICE_AREAS` array in `script.js`. Changes appear automatically in the Service Area section.

### Update Testimonials
Find the testimonials section in `index.html` and edit the testimonial cards:

```html
<div class="testimonial-card">
    <div class="testimonial-rating">★★★★★</div>
    <p class="testimonial-text">
        "Your testimonial text here..."
    </p>
    <p class="testimonial-author">— Initials, Location</p>
</div>
```

## 📱 Browser Support

This website works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Technical Details

### File Structure
```
ParalegalWebsite/
├── index.html       # Main HTML file
├── styles.css       # All styles
├── script.js        # JavaScript functionality
└── README.md        # This file
```

### Technologies Used
- HTML5 (semantic markup)
- CSS3 (Grid, Flexbox, CSS Variables)
- Vanilla JavaScript (ES6+)
- No external dependencies or frameworks

### Performance
- Minimal file sizes
- No external libraries
- Fast loading times
- Mobile-optimized

## 🛎️ Services Offered

### 1. Translation & Document Support
Certified document translation (English ↔ Spanish/Portuguese and other languages), assistance preparing immigration forms, court paperwork, and other official documents. **No legal advice provided.**

### 2. Marriage Officiation (Pennsylvania Certified)
Legally authorized to solemnize marriages in the Commonwealth of Pennsylvania. Services include:
- Ceremony officiation (civil, bilingual, or religious-themed)
- Assistance understanding Pennsylvania marriage license requirements
- Coordination with county offices for license filing

> **Note:** The officiant must be registered with the Pennsylvania Department of State or ordained through a recognized organization. Verify your certification status before advertising this service.

### 3. Immigration Assistance
Non-attorney immigration document preparation and support, including:
- Assistance completing USCIS forms (I-130, I-485, I-765, N-400, etc.)
- Translation of supporting documents
- Checklist guidance for application packages
- Referrals to licensed immigration attorneys for legal questions

> **Disclaimer:** Immigration assistance is limited to form preparation and document organization. This is **not** legal representation. Clients must be clearly informed that you are not an immigration attorney and cannot provide legal advice under 8 CFR § 292.

### 4. Basic Accounting Services
Bookkeeping and administrative financial services for individuals and small businesses, including:
- Income and expense tracking
- Monthly bookkeeping and bank reconciliation
- Invoicing and accounts payable/receivable support
- Preparation of records for tax filing (clients file with a licensed CPA or tax preparer)
- Business registration document assistance (LLC formation, EIN application support)

> **Note:** Accounting services are administrative in nature. For tax advice, audits, or CPA-certified statements, clients will be referred to a licensed accountant.

---

## ⚖️ Legal Compliance

The website includes multiple disclaimers that state:
- "Not a law firm. No legal advice provided."
- Services are limited to document preparation and administrative support
- Disclaimers appear in: Hero section, Contact section, Footer

**Important:** Ensure your business operations comply with:
- Pennsylvania state laws regarding the unauthorized practice of law (UPL)
- 8 CFR § 292 regarding non-attorney immigration representatives
- Pennsylvania Department of State requirements for marriage officiants
- Any applicable licensing or bonding requirements for document preparers

## 📞 Support & Customization

Need help customizing this website? Here are some resources:
- HTML basics: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML)
- CSS tutorials: [CSS-Tricks](https://css-tricks.com)
- JavaScript guide: [JavaScript.info](https://javascript.info)

## 📄 License

This website template is provided as-is for your business use. Feel free to modify and customize as needed.

---

**Remember:** Update all placeholder information in `script.js` before deploying your website!
