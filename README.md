# Meeticulous — Personalized No-Show Cost Calculator (Category 2)

A complete, responsive **Design from Scratch** redesign of the [Meeticulous No-Show Cost Calculator](https://meeticulous.com/tools/no-show-cost-calculator), built in Meeticulous's official brand system (`#960D32` crimson, `#FBF5F3` warm cream, `Bricolage Grotesque` & `Poppins`).

- **Live Vercel Demo:** https://meeticulous-no-show-calculator.vercel.app/
- **GitHub Repository:** https://github.com/Shashgavhale30/meeticulous
- **Companion Assignment (Category 1 — Wall of Love):** [Live Site](https://meeticulous-wall-of-love.vercel.app/) · [GitHub](https://github.com/Shashgavhale30/Meeticulous-WallofLove)

---

## What This Page Does (At a Glance)

Appointment-based businesses lose both **unbilled revenue** and **calendar hours** every time a client fails to show up. Instead of a static 3-input form, this experience adapts to the user's business type, lets them choose which metrics matter most, and turns abstract percentages into an exportable action plan.

### Main Highlights

- **Personalized by Business Type:** Choose from **Coach / Trainer** *(primary showcase)*, **Healthcare / Clinic**, **Salon / Spa**, **Consultant**, **Creative Agency**, or **Other** *(with custom business name input)*. Labels, terminology, benchmarks, and insights adapt automatically while using one shared calculation engine.
- **Interactive Split-Screen Calculator:** Synchronized range sliders and editable numeric inputs for **monthly bookings**, **average booking value (`₹`)**, **current no-show rate (`%`)**, **session duration (`min` with quick presets)**, and **adjustable target no-show rate (`%`)** with instant live updates and edge-case handling.
- **Customizable Results Dashboard:** Toggle any combination of **6 KPIs** (Monthly loss, Annual loss, Wasted working hours, Potential annual recovery, Missed appointments/month, No-show rate analysis) with session persistence, a minimum-one-metric guard, current-vs-target comparison bars, and an **Every 1% drop** sensitivity insight.
- **Dedicated Diagnostic Report (`#no-show-report`):** Structured baseline assessment with a leakage signal badge, line-item breakdown table, **Download CSV Report**, **Print / Save PDF**, **Copy summary**, and **Shareable URL** (`?biz=...&b=...&v=...&r=...&d=...&t=...`).
- **Mobile-First Polish (`375px` & `1280px`):** Includes a smart sticky mobile live-results bar that stays visible while editing inputs and hides automatically once results enter the viewport.
- **Meeticulous Solution & Future Tool Requests:** Explains authentic ways Meeticulous reduces no-shows (*upfront UPI checkout*, *24h + 1h WhatsApp & email reminders*, *booking pages + Google Calendar sync*) and includes a validated frontend demo form for requesting future calculators.

---

## Design Rationale (5 Lines)

1. **Problem:** The original calculator used a bare three-input form with no sliders, no wasted-time metric, no editable target no-show rate, and no visual or exportable breakdown.
2. **Audience:** Appointment-based Indian professionals—highlighting coaches and trainers alongside clinics, salons, consultants, and creative agencies losing revenue and calendar hours to missed bookings.
3. **Approach:** Designed an unmistakably Meeticulous split-screen experience with business-type personalization, synchronized sliders/inputs, and customizable KPI cards driven by one deterministic calculation engine.
4. **Usability & Impact:** Live recovery comparisons, a sticky mobile summary bar, and a dedicated downloadable CSV/printable report help users turn abstract percentages into an actionable baseline before adopting upfront UPI payments and WhatsApp reminders.
5. **Continuous Discovery:** Added an interactive future-tool request form (validated locally in demo mode), tailored insights, and FAQs to complete the end-to-end product journey.

---

## Verified Calculation Formulas

- **Monthly missed appointments:** `monthlyBookings × (currentNoShowRate / 100)`
- **Monthly revenue loss:** `missedAppointmentsMonthly × averageBookingValue`
- **Annual revenue loss:** `monthlyLoss × 12`
- **Unused working hours / month:** `missedAppointmentsMonthly × (appointmentDurationMinutes / 60)`
- **Potential annual recovery:** `monthlyBookings × (Math.max(0, currentNoShowRate - effectiveTargetRate) / 100) × averageBookingValue × 12` *(where `effectiveTargetRate = Math.min(currentNoShowRate, targetNoShowRate)`)*

*Assumes constant monthly booking volume and average fee over 12 months, and that recovered slots are attended and paid for.*

---

## Tech Stack & Local Development

- **Stack:** React 18, Vite 6, Tailwind CSS v4, Lucide React
- **Tested Viewports:** `375px` mobile, `768px` tablet, `1280px` desktop (`0` horizontal overflow, `0` console errors)

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```
