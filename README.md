# ⚕ APEXBOOK — Clinical Appointment OS

> A technical, terminal-inspired appointment booking platform for clinics. Built with React + Framer Motion, featuring a full multi-step booking flow, live calendar scheduling, deposit payments, and a real-time appointment ledger.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-00ff87.svg)](LICENSE)

---

## ✦ Design Direction

ApexBook trades the typical "friendly SaaS" booking UI for a **technical, systems-console aesthetic** — dark terminal palette, monospace data readouts, bracket-corner panels, scanline overlay, live system clock, and animated status indicators. Every interaction (step transitions, hover states, slot selection, success screen) is driven by **Framer Motion**.

| Element | Choice |
|---|---|
| Typography | `JetBrains Mono` (data/labels) + `Space Grotesk` (headings) |
| Palette | Near-black base, electric cyan accent, terminal green for success states |
| Motion | Framer Motion — spring transitions, staggered list reveals, layout animations |
| Layout | Fixed sidebar console + live system status (clock, uptime, encryption) |

## ✦ Features

- **5-Step Booking Flow** — Service → Specialist → Schedule → Patient → Payment, each with Framer Motion enter/exit transitions
- **Custom Calendar** — built from scratch, weekends/past dates disabled, animated month transitions
- **Live Slot Grid** — staggered entrance animation, booked/open/selected states
- **Form Validation** — inline error states with live clearing on input
- **Payment UI** — card/PayPal/Apple Pay with animated radio selection and live card formatting
- **Booking Ledger** — filterable appointment table with cancel/revoke actions
- **Animated Dashboard** — live stat cards, service performance bars, specialist roster
- **Fully Responsive** — sidebar collapses, grids reflow down to mobile

## ✦ Tech Stack

- **React 18** (function components + hooks)
- **Framer Motion 11** — all animation/transitions
- **CSS Modules** — scoped, maintainable styling per component
- **Zero UI library dependency** — every component built from scratch

## ✦ Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## ✦ Project Structure

```
apexbook/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Layout/          # Sidebar, TopBar
│   │   ├── UI/               # Panel, Button, FormField, Toast — reusable primitives
│   │   └── Booking/           # StepBar, ServiceGrid, DoctorGrid, Calendar,
│   │                          # TimeSlots, PatientForm, PaymentPanel,
│   │                          # SummarySidebar, SuccessScreen
│   ├── pages/                # Dashboard, Booking, Appointments
│   ├── hooks/                 # useBooking, useAppointments
│   ├── data/                  # constants.js — services, doctors, time slots
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.js
│   └── index.css              # design tokens (CSS variables) + global styles
├── package.json
└── README.md
```

## ✦ Key Engineering Patterns

**Custom hooks for state isolation** — `useBooking` manages the in-progress booking draft; `useAppointments` manages the confirmed ledger, derived stats (confirmed count, total deposits) computed inline.

**CSS Modules + design tokens** — All color/spacing/font values live in `:root` CSS variables in `index.css`, consumed by every module for a single source of truth.

**Framer Motion patterns used**
- `AnimatePresence` for step/page transitions (`mode="wait"`)
- `layoutId` shared-element transitions for the active nav indicator
- Staggered list reveals (`delay: i * 0.05`) across service grids, doctor cards, time slots
- Spring physics on the success screen confirmation ring

## ✦ Extending to Production

| Feature | Suggested approach |
|---|---|
| Backend API | Node/Express or Next.js API routes |
| Database | PostgreSQL + Prisma |
| Real Payments | Stripe Elements (replace mock `PaymentPanel`) |
| Auth | Clerk or NextAuth.js |
| Email | Resend or Nodemailer |
| Calendar Sync | Google Calendar API |

## ✦ License

MIT — free to use in personal and commercial projects.

---

Built as a portfolio piece demonstrating component architecture, custom hooks, and motion design in React.
