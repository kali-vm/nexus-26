# NEXUS '26 — Smart Event & Hackathon Management Portal

A full-stack, mobile-responsive event registration, QR ticketing, and live check-in platform built with zero recurring infrastructure cost.

## Live Deployment
- **Public Event Portal:** https://kali-vm.github.io/nexus-26/
- **QR Ticket Retrieval:** https://kali-vm.github.io/nexus-26/pass.html
- **Organizer Command Center:** https://kali-vm.github.io/nexus-26/admin.html *(Demo Passcode: `NEXUS2026`)*

## Key Features
- **Responsive Landing Page (`index.html`):** Live countdown timer, competition tracks, prize pool showcase, interactive Day 1/Day 2 schedule tabs, FAQ accordion, and mobile navigation drawer.
- **Cloud Registration & QR Pass (`pass.html`):** Writes participant records directly to Supabase PostgreSQL, generates unique `NX26-XXXX` IDs with JSON-encoded QR codes, and supports cross-device pass lookup by Ticket ID or Email.
- **Organizer Command Center (`admin.html`):** Passcode-protected dashboard featuring live KPIs, search/track filtering, mobile card views, CSV export, and real-time **webcam QR code scanning** (`html5-qrcode`).
- **Automated Digital Certificates (`certificate.html`):** Unlocks verified, print-ready landscape PDF certificates upon check-in.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Custom Properties, Glassmorphism, Responsive Grid/Flexbox), Vanilla JavaScript (ES6+)
- **Backend & Database:** Supabase (PostgreSQL + Row-Level Security)
- **Libraries:** `supabase-js`, `QRCode.js`, `html5-qrcode`
- **Hosting:** GitHub Pages
