/**
 * FAQs grounded in the official Meeticulous No-Show Cost Calculator page,
 * expanded cleanly to document the personalized hours and target-rate model.
 */

export const FAQS = [
  {
    id: 'formula',
    question: 'How is the cost of a no-show calculated?',
    answer:
      'Missed appointments per month = monthly bookings × your current no-show rate. Multiplying missed appointments by your average booking value gives the monthly revenue loss, and multiplying by 12 gives the annual revenue loss. If you enter an appointment duration, unused working hours = missed appointments × session duration in hours.',
  },
  {
    id: 'recovery-assumptions',
    question: 'How does the potential annual recovery estimate work?',
    answer:
      'The recovery estimate multiplies your monthly bookings by the percentage-point improvement between your current no-show rate and your selected target rate, then multiplies by your average booking value and 12 months. It assumes booking volume and average fee stay constant and recovered slots are attended and paid for — it is a planning estimate rather than a guarantee.',
  },
  {
    id: 'average-rate',
    question: 'What is an average no-show rate for appointments?',
    answer:
      'It varies widely by industry — many service businesses, coaches, and clinics see 10–30% of booked appointments turn into no-shows, and the rate is typically higher for free-to-book slots with no reminder. Enter your own tracked rate for an accurate figure, or use 15–20% as a starting estimate.',
  },
  {
    id: 'reduce-noshows',
    question: 'How do I reduce appointment no-shows?',
    answer:
      'The two biggest levers are collecting payment upfront at the time of booking (a prepaid slot is rarely skipped) and sending automatic reminders — WhatsApp reminders in particular see 95%+ open rates in India. Meeticulous includes both UPI checkout and automated WhatsApp + email reminders out of the box.',
  },
  {
    id: 'free-tool',
    question: 'Is this calculator free to use?',
    answer:
      'Yes — this calculator is completely free with no sign-up required. Meeticulous also offers a free-to-start plan for hosts, and its Pro plan is a flat subscription fee with 0% commission on appointments.',
  },
];
