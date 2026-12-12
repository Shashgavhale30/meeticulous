# Meeticulous — Personalized No-Show Cost Calculator (Category 2 Redesign)

A responsive, interactive React + Tailwind CSS redesign of the [Meeticulous No-Show Cost Calculator](https://meeticulous.com/tools/no-show-cost-calculator) built in Meeticulous's brand system (`#960D32` crimson, `#FBF5F3` warm cream, `Bricolage Grotesque` + `Poppins`).

## Key Features

- **Personalized Business Experience**: Select from **Coach / Trainer** (primary showcase), **Healthcare / Clinic**, **Salon / Spa**, **Consultant**, **Creative Agency**, or **Other Business** (with custom practice label) to adapt copy, labels, benchmarks, and contextual insights while using one shared deterministic calculation engine.
- **Interactive Split-Screen Calculator**: Synchronized range sliders and numeric inputs for monthly bookings, average booking value (`₹` INR), current no-show rate (`%`), appointment duration (`min`), and adjustable target no-show rate (`%`), updating live with input validation and transparent calculation assumptions.
- **Customizable Results Dashboard**: Toggle any subset of the 6 KPIs (monthly loss, annual loss, wasted working hours, potential annual recovery, missed appointments/month, no-show rate analysis) with session persistence, minimum-one-metric guard, and a current-vs-target revenue impact comparison chart.
- **Future Tool Request (Frontend Demo)**: Interactive form with 8 predefined tool suggestions, custom description, optional email validation, and explicit demo-mode confirmation (no backend server required or implied).
- **Accessible & Responsive**: Designed for `375px` mobile and `1280px` desktop with keyboard navigation, visible focus rings, `aria-live` result updates, and `prefers-reduced-motion` support.

## Calculation Formulas

- `missedAppointmentsMonthly = monthlyBookings * (currentNoShowRate / 100)`
- `monthlyLoss = missedAppointmentsMonthly * averageBookingValue`
- `annualLoss = monthlyLoss * 12`
- `unusedHoursMonthly = missedAppointmentsMonthly * (appointmentDurationMinutes / 60)`
- `annualRecovery = monthlyBookings * (Math.max(0, currentNoShowRate - effectiveTargetRate) / 100) * averageBookingValue * 12` (where `effectiveTargetRate = Math.min(currentNoShowRate, targetNoShowRate)`)

## Local Development

```bash
npm install
npm run dev
npm run build
```
