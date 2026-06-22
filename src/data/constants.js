// ═══════════════════════════════════════════════════
// APEXBOOK — App Constants & Data
// ═══════════════════════════════════════════════════

export const SERVICES = [
  { id: 1, name: 'General Consultation', duration: 30, price: 50,  icon: '🩺', category: 'MED', code: 'GEN-001', availability: 92 },
  { id: 2, name: 'Dental Checkup',       duration: 45, price: 80,  icon: '🦷', category: 'DEN', code: 'DEN-002', availability: 74 },
  { id: 3, name: 'Skin Assessment',      duration: 30, price: 65,  icon: '✦',  category: 'DRM', code: 'DRM-003', availability: 88 },
  { id: 4, name: 'Eye Examination',      duration: 40, price: 75,  icon: '◎',  category: 'OPH', code: 'OPH-004', availability: 61 },
  { id: 5, name: 'Physiotherapy',        duration: 60, price: 90,  icon: '⬡',  category: 'PHY', code: 'PHY-005', availability: 45 },
  { id: 6, name: 'Mental Wellness',      duration: 60, price: 100, icon: '◈',  category: 'PSY', code: 'PSY-006', availability: 83 },
];

export const DOCTORS = [
  { id: 1, name: 'Dr. Sarah Chen',    specialty: 'General Practitioner', rating: 4.9, reviews: 312, initials: 'SC', accent: '#00e5ff', id_code: 'DOC-0014' },
  { id: 2, name: 'Dr. Marcus Reid',   specialty: 'Dentist',              rating: 4.8, reviews: 245, initials: 'MR', accent: '#7c3aed', id_code: 'DOC-0021' },
  { id: 3, name: 'Dr. Priya Nair',    specialty: 'Dermatologist',        rating: 4.9, reviews: 189, initials: 'PN', accent: '#00ff87', id_code: 'DOC-0033' },
  { id: 4, name: 'Dr. James Okafor',  specialty: 'Ophthalmologist',      rating: 4.7, reviews: 156, initials: 'JO', accent: '#ff6b35', id_code: 'DOC-0047' },
];

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30',
];

export const BLOCKED_SLOTS = ['10:00', '11:30', '14:00', '15:30'];

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export const DAYS_SHORT = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

export const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: '▦', sub: 'System overview'       },
  { id: 'book',         label: 'New Booking',  icon: '⊕', sub: 'Schedule appointment'  },
  { id: 'appointments', label: 'Records',      icon: '≡', sub: 'Appointment log'        },
];

export const SERVICE_PERF = [72, 58, 84, 46, 63, 91];
