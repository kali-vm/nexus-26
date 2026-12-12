# Event Pro — Collegiate Hackathon & Symposium Management Portal

A full-stack, mobile-responsive event registration, unique-ID authentication, QR ticketing, and organizer command platform built with HTML5, CSS3, Vanilla JavaScript, and Supabase PostgreSQL.

## Live Deployment
- **Public Event Portal:** https://kali-vm.github.io/nexus-26/
- **Student Portal (Unique ID Login & Sign Up):** https://kali-vm.github.io/nexus-26/student.html
- **Approved QR Entry Pass Lookup:** https://kali-vm.github.io/nexus-26/pass.html
- **Staff Command Center:** https://kali-vm.github.io/nexus-26/admin.html
  - **Master Staff ID:** `STF-0001`
  - **Email:** `admin@eventpro.edu`
  - **Passcode:** `EVENTPRO2026`

## Core Architecture & Features
- **Strict Unique ID Authentication (`student.html` & `admin.html`):** Students generate a unique `STU-XXXX` login ID upon signup and must authenticate using **Unique ID + Email + Password**, with built-in self-service password reset. Organizers use `STF-XXXX` credentials and can issue or revoke coordinator IDs.
- **Dynamic Hackathon & Event Manager (`admin.html`):** Organizers can launch new events with custom seat capacities or take down/restore events live without touching code.
- **Per-Event Real-Time Seat Availability (`index.html`):** Selecting an event dynamically queries remaining capacity (`total_seats - active_registrations`) for that specific event.
- **Application Approval & Rejection Workflow:** Student requests enter as `Pending`. Staff can **Approve** (activating the student's QR pass) or **Reject** (automatically releasing the seat back to the event pool).
- **Webcam QR Check-In & PDF Certificates:** Live camera QR verification (`html5-qrcode`) unlocks print-ready landscape PDF participation certificates (`certificate.html`).
