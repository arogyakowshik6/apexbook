// ═══════════════════════════════════════════════════
// APEXBOOK — App Constants & Data (v2 — Mentor Update)
// ═══════════════════════════════════════════════════

export const SERVICES = [
  { id: 1, name: 'General Consultation', duration: 30, price: 50,  icon: '🩺', category: 'MED', code: 'GEN-001', availability: 92, type: 'in-person' },
  { id: 2, name: 'Dental Checkup',       duration: 45, price: 80,  icon: '🦷', category: 'DEN', code: 'DEN-002', availability: 74, type: 'in-person' },
  { id: 3, name: 'Skin Assessment',      duration: 30, price: 65,  icon: '✦',  category: 'DRM', code: 'DRM-003', availability: 88, type: 'both'      },
  { id: 4, name: 'Eye Examination',      duration: 40, price: 75,  icon: '◎',  category: 'OPH', code: 'OPH-004', availability: 61, type: 'in-person' },
  { id: 5, name: 'Physiotherapy',        duration: 60, price: 90,  icon: '⬡',  category: 'PHY', code: 'PHY-005', availability: 45, type: 'both'      },
  { id: 6, name: 'Mental Wellness',      duration: 60, price: 100, icon: '◈',  category: 'PSY', code: 'PSY-006', availability: 83, type: 'telehealth' },
];

export const DOCTORS = [
  { id: 1, name: 'Dr. Sarah Chen',   specialty: 'General Practitioner', rating: 4.9, reviews: 312, initials: 'SC', accent: '#00e5ff', id_code: 'DOC-0014', clinic: 'Central', telehealth: true  },
  { id: 2, name: 'Dr. Marcus Reid',  specialty: 'Dentist',              rating: 4.8, reviews: 245, initials: 'MR', accent: '#7c3aed', id_code: 'DOC-0021', clinic: 'North',   telehealth: false },
  { id: 3, name: 'Dr. Priya Nair',   specialty: 'Dermatologist',        rating: 4.9, reviews: 189, initials: 'PN', accent: '#00ff87', id_code: 'DOC-0033', clinic: 'Central', telehealth: true  },
  { id: 4, name: 'Dr. James Okafor', specialty: 'Ophthalmologist',      rating: 4.7, reviews: 156, initials: 'JO', accent: '#ff6b35', id_code: 'DOC-0047', clinic: 'South',   telehealth: false },
];

export const CLINICS = [
  { id: 1, name: 'ApexBook Central', location: 'London, EC1A 1BB',  patients: 1240, staff: 18, rating: 4.9, status: 'open',   queue: 4  },
  { id: 2, name: 'ApexBook North',   location: 'London, N1 9GU',    patients: 876,  staff: 11, rating: 4.7, status: 'open',   queue: 2  },
  { id: 3, name: 'ApexBook South',   location: 'London, SE1 7PB',   patients: 654,  staff: 9,  rating: 4.8, status: 'open',   queue: 7  },
  { id: 4, name: 'ApexBook East',    location: 'London, E1 6RF',    patients: 432,  staff: 7,  rating: 4.6, status: 'closed', queue: 0  },
];

export const QUEUE_ITEMS = [
  { id: 'Q-001', name: 'James Patel',    service: 'General Consultation', wait: 8,  status: 'in-progress', token: 'A01' },
  { id: 'Q-002', name: 'Emma Wilson',    service: 'Skin Assessment',       wait: 22, status: 'waiting',     token: 'A02' },
  { id: 'Q-003', name: 'Carlos Diaz',    service: 'Eye Examination',       wait: 35, status: 'waiting',     token: 'A03' },
  { id: 'Q-004', name: 'Sophie Turner',  service: 'General Consultation',  wait: 48, status: 'waiting',     token: 'A04' },
  { id: 'Q-005', name: 'Omar Farouk',    service: 'Mental Wellness',       wait: 61, status: 'waiting',     token: 'A05' },
];

export const EHR_RECORDS = [
  { id: 'EHR-7721', patient: 'John Doe',     dob: '1990-03-14', blood: 'O+',  allergies: ['Penicillin'], lastVisit: '2025-11-20', conditions: ['Hypertension'], doctor: 'Dr. Sarah Chen'  },
  { id: 'EHR-4432', patient: 'Emma Wilson',  dob: '1985-07-22', blood: 'A-',  allergies: ['None'],       lastVisit: '2025-12-01', conditions: ['Asthma'],        doctor: 'Dr. Priya Nair'  },
  { id: 'EHR-9901', patient: 'Carlos Diaz',  dob: '1978-01-09', blood: 'B+',  allergies: ['Aspirin'],    lastVisit: '2025-10-15', conditions: ['Diabetes T2'],   doctor: 'Dr. James Okafor'},
];

export const ANALYTICS_MONTHLY = [
  { month: 'JUL', bookings: 142, revenue: 11240, cancellations: 12, telehealth: 28 },
  { month: 'AUG', bookings: 168, revenue: 13450, cancellations: 9,  telehealth: 35 },
  { month: 'SEP', bookings: 155, revenue: 12100, cancellations: 14, telehealth: 41 },
  { month: 'OCT', bookings: 189, revenue: 15200, cancellations: 8,  telehealth: 52 },
  { month: 'NOV', bookings: 201, revenue: 16800, cancellations: 11, telehealth: 67 },
  { month: 'DEC', bookings: 178, revenue: 14300, cancellations: 15, telehealth: 73 },
];

export const BILLING_RECORDS = [
  { id: 'INV-2201', patient: 'John Doe',    service: 'General Consultation', amount: 50,  insurance: 'BlueCross', status: 'paid',    date: '2025-12-01' },
  { id: 'INV-2202', patient: 'Emma Wilson', service: 'Skin Assessment',       amount: 65,  insurance: 'Aetna',     status: 'pending', date: '2025-12-03' },
  { id: 'INV-2203', patient: 'Carlos Diaz', service: 'Eye Examination',       amount: 75,  insurance: 'BUPA',      status: 'claimed', date: '2025-12-05' },
  { id: 'INV-2204', patient: 'John Doe',    service: 'Physiotherapy',         amount: 90,  insurance: 'BlueCross', status: 'pending', date: '2025-12-08' },
];

export const TIME_SLOTS = [
  '09:00','09:30','10:00','10:30',
  '11:00','11:30','13:00','13:30',
  '14:00','14:30','15:00','15:30',
  '16:00','16:30',
];

export const BLOCKED_SLOTS = ['10:00','11:30','14:00','15:30'];

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export const DAYS_SHORT = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

export const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',       icon: '▦', sub: 'System overview'        },
  { id: 'book',         label: 'New Booking',      icon: '⊕', sub: 'Schedule appointment'   },
  { id: 'appointments', label: 'Records',          icon: '≡', sub: 'Appointment log'         },
  { id: 'analytics',    label: 'Analytics',        icon: '◉', sub: 'Trends & revenue'        },
  { id: 'ehr',          label: 'Health Records',   icon: '♥', sub: 'EHR integration'         },
  { id: 'billing',      label: 'Billing',          icon: '◫', sub: 'Insurance & invoices'    },
  { id: 'queue',        label: 'Queue',            icon: '▤', sub: 'Wait times & walk-ins'   },
  { id: 'clinics',      label: 'Clinics',          icon: '⬡', sub: 'Multi-branch management' },
  { id: 'telehealth',   label: 'Telehealth',      icon: '📹', sub: 'Virtual consultations'  },
  { id: 'portal',       label: 'Patient Portal',   icon: '◑', sub: 'Self-service'            },
];

export const SERVICE_PERF = [72, 58, 84, 46, 63, 91];
