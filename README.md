# DGS-Pay - Enterprise Payment Gateway Website

A production-ready, modern fintech website for DGS-Pay payment gateway. Built with clean design principles, comprehensive documentation, and mobile-first approach.

## 🎨 Design Principles

- **Pure white background** with blue/navy primary colors
- **Orange accent** used sparingly for highlights
- **NO gradients** - clean, flat design
- **High contrast** for accessibility
- **Professional icons** from Lucide (no emojis)
- **Section-based layouts** (minimal card usage)

## 📱 Features

### Pages
- **Landing Page** - Hero section with value proposition and feature highlights
- **Pricing** - Transparent pricing for mobile money, card payments, and bank transfers
- **Documentation** - Comprehensive single-page API documentation with sidebar navigation
- **Why DGS-Pay** - Differentiators, architecture, and reliability
- **Partners** - Showcase of companies using DGS-Pay
- **About** - Company mission, story, and team
- **Get Started** - Step-by-step onboarding flow
- **Login** - Secure authentication page

### Navigation
- **Desktop/Tablet**: Sticky top navigation bar (non-transparent, solid background)
- **Mobile**: Bottom app-like navigation with icons for thumb-friendly access
- **Announcement Bar**: Dismissible top banner for news and updates

### Documentation Features
- Single-page layout with sticky sidebar
- Section jumping with smooth scrolling
- Search functionality
- Syntax highlighting with Prism.js
- Code examples for multiple languages
- Complete API reference including:
  - Authentication & Bearer tokens
  - Mobile Money API (MTN, Airtel, Vodafone)
  - Card Payments API with AES-256-CBC encryption
  - Payouts & Disbursement API
  - Wallet & Transactions API
  - Testing & Simulation
  - Error codes and handling

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Professional icon library
- **Prism.js** - Syntax highlighting for code blocks
- **Vanilla JavaScript** - No framework dependencies

## 🚀 Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. No build process required - it's ready to deploy!

## 📁 Project Structure

```
/
├── index.html              # Landing page
├── pricing.html            # Pricing information
├── documentation.html      # Complete API documentation
├── why-dgs-pay.html       # Why choose DGS-Pay
├── partners.html          # Partners and customers
├── about.html             # About the company
├── get-started.html       # Onboarding flow
├── login.html             # Authentication page
├── css/
│   └── styles.css         # Custom styles
├── js/
│   └── main.js            # JavaScript functionality
├── images/                # Image assets (placeholders included)
└── README.md              # This file
```

## 🌍 Supported Countries

DGS-Pay supports payment collection and disbursement in:
- 🇷🇼 Rwanda (RWF)
- 🇺🇬 Uganda (UGX)
- 🇰🇪 Kenya (KES)
- 🇳🇬 Nigeria (NGN)

## 💳 Payment Methods

### Collection (Payin)
- **Mobile Money**: MTN, Airtel, Vodafone
- **Cards**: Visa, Mastercard (local and international)
- **Bank Transfers**: Multiple banks in Rwanda

### Disbursement (Payout)
- **Mobile Money**: Direct to mobile wallets
- **Bank Transfers**: 15+ banks in Rwanda
- **International**: Contact for cross-border transfers

## 🔐 Security

- AES-256-CBC encryption for card data
- PCI DSS compliant infrastructure
- 3D Secure authentication
- Webhook signature verification
- 99.9% uptime SLA

## 📝 API Documentation

The documentation page includes complete guides for:
- Bearer token authentication
- Mobile money payment collection
- Card payment processing with encryption
- Multi-step card authorization
- Bank and mobile money payouts
- Wallet balance and transaction management
- Sandbox testing and simulation

## 🎯 SEO & Accessibility

- Semantic HTML structure
- Meta descriptions for all pages
- Alt text for images
- ARIA labels where needed
- Mobile-first responsive design
- Fast loading times

## 📱 Mobile Experience

- Bottom navigation bar for thumb-friendly access
- Responsive grid layouts
- Touch-friendly buttons and links
- Optimized for all screen sizes

## 🎨 Color Palette

- **Primary Blue**: `#1e40af`
- **Navy**: `#1e3a8a`
- **Accent Orange**: `#f97316`
- **Pure Black**: `#000000`
- **Pure White**: `#FFFFFF`

## 📞 Contact & Support

- Email: support@dgspay.rw
- Phone: +250 788 123 456
- Location: Kigali, Rwanda

## 📄 License

© 2025 DGS-Pay. All rights reserved.

---

**Built with ❤️ for African businesses**
