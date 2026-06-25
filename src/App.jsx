import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import Toast from './components/UI/Toast';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Appointments from './pages/Appointments';
import Analytics from './pages/Analytics';
import EHR from './pages/EHR';
import Billing from './pages/Billing';
import Queue from './pages/Queue';
import Clinics from './pages/Clinics';
import Portal from './pages/Portal';
import Telehealth from './pages/Telehealth';
import { useAppointments } from './hooks/useAppointments';
import styles from './App.module.css';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [toast, setToast] = useState(null);

  const { appointments, addAppointment, cancelAppointment, confirmedCount, totalDeposits } = useAppointments();

  function handleBookingComplete(booking) { addAppointment(booking); }
  function handleCancel(id) { cancelAppointment(id); setToast({ message: 'APPOINTMENT_REVOKED', type: 'info' }); }

  const pages = {
    dashboard:    <Dashboard appointments={appointments} confirmedCount={confirmedCount} totalDeposits={totalDeposits} onNavigate={setPage} />,
    book:         <Booking onComplete={handleBookingComplete} />,
    appointments: <Appointments appointments={appointments} onCancel={handleCancel} />,
    analytics:    <Analytics />,
    ehr:          <EHR />,
    billing:      <Billing />,
    queue:        <Queue />,
    clinics:      <Clinics />,
    portal:       <Portal appointments={appointments} />,
    telehealth:   <Telehealth />,
  };

  return (
    <div className={styles.shell}>
      <Sidebar currentPage={page} onNavigate={setPage} appointmentCount={confirmedCount} />
      <div className={styles.content}>
        <TopBar page={page} />
        <main className={styles.main}>
          <AnimatePresence mode="wait">
            <motion.div key={page}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}>
              {pages[page] || pages.dashboard}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
