/**
 * Business-type personalization profiles.
 * Coach / Trainer is the primary demonstration scenario and default selection.
 * All profiles share one deterministic calculation engine while adapting labels,
 * copy, benchmarks, and contextual explanations.
 */

export const BUSINESS_TYPES = [
  {
    id: 'coach',
    name: 'Coach / Trainer',
    badge: 'Primary Showcase',
    shortDescription: 'Fitness coaches, personal trainers, life coaches, and educators.',
    iconName: 'Dumbbell',
    heroEyebrow: 'Personalized for Coaches & Trainers',
    heroHeadline: 'Your coaching business deserves every session.',
    heroSubheadline:
      'Understand how missed sessions affect your coaching income, training hours, and client momentum — and see what happens when clients pay and confirm upfront.',
    defaults: {
      monthlyBookings: 40,
      averageBookingValue: 1200,
      currentNoShowRate: 18,
      appointmentDurationMinutes: 60,
      targetNoShowRate: 5,
    },
    inputCopy: {
      bookingsLabel: 'Monthly training sessions',
      bookingsHint: 'How many 1:1 or coaching sessions are booked in a typical month.',
      valueLabel: 'Average session fee',
      valueHint: 'Typical amount earned per completed coaching or training session.',
      noShowLabel: 'Current client no-show rate',
      noShowHint: 'Share of booked sessions where clients miss or cancel too late to refill.',
      durationLabel: 'Average session duration',
      durationHint: 'Used to estimate unused coaching hours left empty on your calendar.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Estimate recovery if upfront fees and WhatsApp reminders reduce missed sessions.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly session revenue loss',
        subtitle: 'Coaching income lost from missed slots each month',
      },
      annualLoss: {
        title: 'Annual coaching revenue loss',
        subtitle: 'Yearly earnings leaking from unbilled training sessions',
      },
      monthlyMissed: {
        title: 'Missed sessions per month',
        subtitle: 'Booked training sessions where clients do not show up',
      },
      wastedHours: {
        title: 'Unused coaching hours',
        subtitle: 'Prep and floor time left unbilled per month',
      },
      annualRecovery: {
        title: 'Potential annual revenue recovery',
        subtitle: 'Projected yearly income retained at your target no-show rate',
      },
      rateAnalysis: {
        title: 'Session attendance analysis',
        subtitle: 'Booked sessions attended vs. missed each month',
      },
    },
    insightCallout: {
      title: 'Why coaching no-shows compound quietly',
      points: [
        'Each missed 1:1 training session leaves both the session fee uncollected and a prime morning or evening slot unusable.',
        'Unpaid trial or single sessions carry the highest drop-off risk when clients book without commitment.',
        'Collecting session fees at booking and sending 24-hour + 1-hour WhatsApp reminders keeps client accountability high.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'monthlyMissed', 'wastedHours', 'annualRecovery'],
  },
  {
    id: 'healthcare',
    name: 'Healthcare / Clinic',
    badge: 'Clinics & Specialists',
    shortDescription: 'Dentists, physiotherapists, dermatologists, and medical practices.',
    iconName: 'Stethoscope',
    heroEyebrow: 'Personalized for Healthcare & Clinics',
    heroHeadline: 'Keep every consultation slot working for patients.',
    heroSubheadline:
      'See how missed patient consultations affect clinic revenue, doctor chair time, and daily capacity — without relying on manual reminder calls.',
    defaults: {
      monthlyBookings: 90,
      averageBookingValue: 800,
      currentNoShowRate: 16,
      appointmentDurationMinutes: 30,
      targetNoShowRate: 5,
    },
    inputCopy: {
      bookingsLabel: 'Monthly consultations',
      bookingsHint: 'Total patient appointments scheduled across a typical month.',
      valueLabel: 'Average consultation fee',
      valueHint: 'Average revenue earned per completed patient visit.',
      noShowLabel: 'Current patient no-show rate',
      noShowHint: 'Share of scheduled visits where patients do not arrive.',
      durationLabel: 'Average consultation duration',
      durationHint: 'Used to estimate unused appointment slots and clinician chair time.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Projected consultation recovery with automated reminders and advance booking.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly consultation revenue loss',
        subtitle: 'Uncollected visit fees from missed clinic slots',
      },
      annualLoss: {
        title: 'Annual consultation revenue loss',
        subtitle: 'Yearly clinic revenue lost to empty appointment chairs',
      },
      monthlyMissed: {
        title: 'Missed consultations per month',
        subtitle: 'Empty patient slots that could not be reassigned in time',
      },
      wastedHours: {
        title: 'Unused appointment hours',
        subtitle: 'Clinician and room capacity sitting idle every month',
      },
      annualRecovery: {
        title: 'Potentially recovered revenue',
        subtitle: 'Estimated annual clinic revenue saved at your target rate',
      },
      rateAnalysis: {
        title: 'Patient attendance breakdown',
        subtitle: 'Share of scheduled consultations successfully fulfilled',
      },
    },
    insightCallout: {
      title: 'What missed clinic slots actually cost',
      points: [
        'Empty consultation windows stall both practitioner time and follow-up treatment plans.',
        'Patients often skip free-to-book visits simply because they forget the date or clinic timing.',
        'Automated WhatsApp reminders and booking-time UPI deposits help patients commit or reschedule early.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'monthlyMissed', 'wastedHours', 'annualRecovery'],
  },
  {
    id: 'salon',
    name: 'Salon / Spa',
    badge: 'Beauty & Wellness',
    shortDescription: 'Hair studios, spas, skincare specialists, and wellness centers.',
    iconName: 'Scissors',
    heroEyebrow: 'Personalized for Salons & Spas',
    heroHeadline: 'Protect your chairs, stylists, and daily bookings.',
    heroSubheadline:
      'Measure how last-minute no-shows drain service revenue and leave stylists waiting — and how booking deposits protect peak weekend slots.',
    defaults: {
      monthlyBookings: 75,
      averageBookingValue: 1500,
      currentNoShowRate: 20,
      appointmentDurationMinutes: 60,
      targetNoShowRate: 5,
    },
    inputCopy: {
      bookingsLabel: 'Monthly service appointments',
      bookingsHint: 'Number of salon, spa, or treatment slots booked per month.',
      valueLabel: 'Average service ticket',
      valueHint: 'Average revenue per completed grooming, hair, or spa appointment.',
      noShowLabel: 'Current no-show rate',
      noShowHint: 'Share of booked appointments that walk out or never arrive.',
      durationLabel: 'Average service duration',
      durationHint: 'Used to calculate unused stylist and treatment room hours.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Expected reduction when clients pay upfront and receive WhatsApp alerts.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly service revenue loss',
        subtitle: 'Lost treatment and styling revenue each month',
      },
      annualLoss: {
        title: 'Annual service revenue loss',
        subtitle: 'Yearly revenue lost from unfulfilled chair bookings',
      },
      monthlyMissed: {
        title: 'Missed service appointments',
        subtitle: 'Scheduled salon/spa visits left empty per month',
      },
      wastedHours: {
        title: 'Unused staff hours',
        subtitle: 'Stylist and therapist hours lost to empty chairs each month',
      },
      annualRecovery: {
        title: 'Potential annual recovery',
        subtitle: 'Projected service revenue retained by cutting no-shows',
      },
      rateAnalysis: {
        title: 'Chair utilization rate',
        subtitle: 'Completed service bookings vs. missed capacity',
      },
    },
    insightCallout: {
      title: 'Why peak-hour salon no-shows hurt twice',
      points: [
        'A 60-minute Friday or weekend no-show displaces a walk-in or paying regular client.',
        'Stylist and therapist schedules stay fixed even when the chair sits empty.',
        'Collecting upfront payment via UPI and automating reminders keeps your service calendar predictable.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'wastedHours', 'annualRecovery', 'monthlyMissed'],
  },
  {
    id: 'consultant',
    name: 'Consultant',
    badge: 'Advisory & Legal',
    shortDescription: 'Business consultants, CAs, lawyers, architects, and advisors.',
    iconName: 'Briefcase',
    heroEyebrow: 'Personalized for Consultants & Advisors',
    heroHeadline: 'Make every advisory hour predictable and paid.',
    heroSubheadline:
      'Quantify the billable fees and calendar time lost when clients skip scheduled consultations — and what prepaid bookings unlock over a year.',
    defaults: {
      monthlyBookings: 30,
      averageBookingValue: 2500,
      currentNoShowRate: 15,
      appointmentDurationMinutes: 45,
      targetNoShowRate: 4,
    },
    inputCopy: {
      bookingsLabel: 'Monthly consultations',
      bookingsHint: 'Paid or scheduled client advisory calls booked each month.',
      valueLabel: 'Average consulting fee',
      valueHint: 'Typical value of one completed client consultation.',
      noShowLabel: 'Current no-show rate',
      noShowHint: 'Share of scheduled client calls that do not happen.',
      durationLabel: 'Average call duration',
      durationHint: 'Used to estimate unused billable advisory hours.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Projected fee recovery when consultations require upfront payment.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly lost consulting fees',
        subtitle: 'Advisory revenue missed due to unfulfilled calls',
      },
      annualLoss: {
        title: 'Annual lost consulting fees',
        subtitle: 'Yearly billable potential lost to client no-shows',
      },
      monthlyMissed: {
        title: 'Missed consultations / month',
        subtitle: 'Scheduled advisory sessions where clients fail to join',
      },
      wastedHours: {
        title: 'Unused billable hours',
        subtitle: 'Reserved calendar hours lost to no-shows per month',
      },
      annualRecovery: {
        title: 'Potential recovered fees',
        subtitle: 'Annual consulting revenue retained at your target rate',
      },
      rateAnalysis: {
        title: 'Consultation completion rate',
        subtitle: 'Completed advisory calls vs. missed bookings',
      },
    },
    insightCallout: {
      title: 'Protecting high-value advisory calendars',
      points: [
        'Senior consultants spend prep time reviewing client context before a call even starts.',
        'Unpaid discovery or advisory bookings have far higher drop-off than prepaid slots.',
        'Synced Google Calendar + Meet links with upfront UPI checkout ensure serious clients show up ready.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'wastedHours', 'annualRecovery', 'monthlyMissed'],
  },
  {
    id: 'agency',
    name: 'Creative Agency',
    badge: 'Studios & Agencies',
    shortDescription: 'Design studios, marketing agencies, video & photo production teams.',
    iconName: 'Palette',
    heroEyebrow: 'Personalized for Creative Agencies',
    heroHeadline: 'Stop losing team bandwidth to missed client calls.',
    heroSubheadline:
      'See what missed discovery calls, client reviews, and studio bookings cost your team in billable opportunity and creative hours.',
    defaults: {
      monthlyBookings: 36,
      averageBookingValue: 3000,
      currentNoShowRate: 17,
      appointmentDurationMinutes: 45,
      targetNoShowRate: 5,
    },
    inputCopy: {
      bookingsLabel: 'Monthly client consultations',
      bookingsHint: 'Scheduled client calls, strategy reviews, or studio bookings per month.',
      valueLabel: 'Average session / booking value',
      valueHint: 'Estimated value of each paid session or consultation slot.',
      noShowLabel: 'Current no-show rate',
      noShowHint: 'Share of client meetings or studio bookings missed without notice.',
      durationLabel: 'Average meeting duration',
      durationHint: 'Used to estimate unused creative and account-team time.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Potential value retained through confirmations and automated reminders.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly lost opportunity value',
        subtitle: 'Monthly value lost from unfulfilled client bookings',
      },
      annualLoss: {
        title: 'Annual lost opportunity value',
        subtitle: 'Yearly revenue impact of missed client consultations',
      },
      monthlyMissed: {
        title: 'Missed client meetings / month',
        subtitle: 'Scheduled consultations or studio slots left unused',
      },
      wastedHours: {
        title: 'Unused team hours',
        subtitle: 'Account & creative team hours blocked by no-shows',
      },
      annualRecovery: {
        title: 'Potential annual recovery',
        subtitle: 'Estimated annual value protected at your target rate',
      },
      rateAnalysis: {
        title: 'Booking show-up rate',
        subtitle: 'Confirmed client attendance vs. missed slots',
      },
    },
    insightCallout: {
      title: 'Keeping creative sprints uninterrupted',
      points: [
        'Client no-shows pull strategists and designers out of deep work for empty meetings.',
        'Automated confirmations and WhatsApp reminders keep multi-stakeholder calls on track.',
        'Paid strategy or studio slots eliminate casual bookings before they reach your calendar.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'wastedHours', 'annualRecovery', 'monthlyMissed'],
  },
  {
    id: 'other',
    name: 'Other',
    badge: 'Custom Practice',
    shortDescription: 'Venues, studios, tutors, astrologers, or any appointment business.',
    iconName: 'Sparkles',
    heroEyebrow: 'Tailored to Your Practice',
    heroHeadline: 'Turn every booked slot into predictable revenue.',
    heroSubheadline:
      'Enter your appointment volume, average value, and no-show rate to uncover the real annual cost of empty calendar slots.',
    defaults: {
      monthlyBookings: 40,
      averageBookingValue: 1200,
      currentNoShowRate: 18,
      appointmentDurationMinutes: 45,
      targetNoShowRate: 5,
    },
    inputCopy: {
      bookingsLabel: 'Monthly bookings',
      bookingsHint: 'Total appointments or bookings scheduled in a typical month.',
      valueLabel: 'Average booking value',
      valueHint: 'Average revenue earned per completed appointment.',
      noShowLabel: 'Current no-show rate',
      noShowHint: 'Share of scheduled bookings where customers do not attend.',
      durationLabel: 'Average appointment duration',
      durationHint: 'Optional duration used to estimate wasted working hours.',
      targetLabel: 'Target no-show rate',
      targetHint: 'Estimate annual recovery if reminders and upfront payment lower no-shows.',
    },
    metricLabels: {
      monthlyLoss: {
        title: 'Monthly revenue loss',
        subtitle: 'Revenue missed from unfulfilled bookings each month',
      },
      annualLoss: {
        title: 'Annual revenue loss',
        subtitle: 'Cumulative annual cost of missed appointments',
      },
      monthlyMissed: {
        title: 'Missed appointments / month',
        subtitle: 'Scheduled slots left empty every month',
      },
      wastedHours: {
        title: 'Unused working hours',
        subtitle: 'Calendar hours lost to no-shows per month',
      },
      annualRecovery: {
        title: 'Potential annual recovery',
        subtitle: 'Estimated revenue saved at your target no-show rate',
      },
      rateAnalysis: {
        title: 'No-show rate analysis',
        subtitle: 'Attended appointments vs. missed appointments',
      },
    },
    insightCallout: {
      title: 'Why every missed slot matters',
      points: [
        'Time-based services cannot resell an expired slot once the clock passes.',
        'Without reminders or advance payment, 10–30% of bookings commonly turn into no-shows.',
        'Combining upfront payment and automated WhatsApp + email reminders addresses both forgetfulness and low commitment.',
      ],
    },
    recommendedMetrics: ['monthlyLoss', 'annualLoss', 'wastedHours', 'annualRecovery', 'monthlyMissed'],
  },
];

export const DEFAULT_BUSINESS_TYPE_ID = 'coach';

/**
 * Returns the business profile matching the id (falling back to Coach / Trainer),
 * and adapts copy slightly if the user entered a custom name under "Other".
 */
export function getBusinessProfile(id, customBusinessName = '') {
  const profile = BUSINESS_TYPES.find((item) => item.id === id) || BUSINESS_TYPES[0];
  if (profile.id === 'other') {
    const label = customBusinessName.trim();
    if (label) {
      return {
        ...profile,
        displayName: label,
        contextPhrase: label,
        ctaPhrase: label.toLowerCase(),
        heroEyebrow: `Personalized for ${label}`,
        heroHeadline: `Your ${label.toLowerCase()} deserves every booked appointment.`,
      };
    }
    return {
      ...profile,
      displayName: 'Custom Practice',
      contextPhrase: 'business',
      ctaPhrase: 'your business',
    };
  }
  return {
    ...profile,
    displayName: profile.name,
    contextPhrase: profile.name,
    ctaPhrase: profile.name.toLowerCase(),
  };
}
