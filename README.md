# Event Pro — Collegiate Hackathon & Symposium Management Portal

A full-stack, mobile-responsive event registration, unique-ID authentication, QR ticketing, and multi-tab organizer command platform built with HTML5, CSS3, Vanilla JavaScript, and Supabase PostgreSQL.

## Live Deployment
- **Public Event Portal:** https://kali-vm.github.io/nexus-26/
- **Student Portal (Unique ID Login & Sign Up):** https://kali-vm.github.io/nexus-26/student.html
- **Approved QR Entry Pass Lookup:** https://kali-vm.github.io/nexus-26/pass.html
- **Staff Command Center:** https://kali-vm.github.io/nexus-26/admin.html
  - **Master Staff ID:** `STF-0001`
  - **Email:** `admin@eventpro.edu`
  - **Passcode:** `EVENTPRO2026`

## Key Features
- **Strict Unique ID Authentication (`student.html` & `admin.html`):** Students generate a unique `STU-XXXX` login ID upon signup and authenticate using **Unique ID + Email + Password** with self-service password reset. Staff use `STF-XXXX` credentials and can issue or revoke coordinator IDs.
- **Multi-Tab Staff Command Center (`admin.html`):**
  - **Approvals & Check-In:** Per-event seat occupancy progress bars, single or bulk approval/rejection of student requests, permanent record deletion, webcam QR scanning (`html5-qrcode`), and CSV export.
  - **Events & Countdown Timer:** Launch new events with individual seat limits, edit capacities, take down/restore events, and control the live kickoff countdown clock.
  - **Registered Students Directory:** Searchable student roster with account management.
  - **Staff & Broadcasts:** Manage coordinator IDs and broadcast live announcement banners across the site.
- **Per-Event Real-Time Seat Availability (`index.html`):** Selecting an event dynamically calculates remaining seats for that specific event.
- **Automated PDF Certificates (`certificate.html`):** Unlocks verified, print-ready landscape PDF participation certificates upon venue check-in.
