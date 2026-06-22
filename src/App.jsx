import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import Toast from './components/UI/Toast';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Appointments from './pages/Appointments';
import { useAppointments } from './hooks/useAppointments';
import styles from './App.module.css';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [toast, setToast] = useState(null);

  const {
    appointments,
    addAppointment,
    cancelAppointment,
    confirmedCount,
    totalDeposits,
  } = useAppointments();

  function handleBookingComplete(booking) {
    addAppointment(booking);
  }

  function handleCancel(id) {
    cancelAppointment(id);
    setToast({ message: 'APPOINTMENT_REVOKED', type: 'info' });
  }

  function handleNavigate(id) {
    setPage(id);
  }

  return (
    <div className={styles.shell}>
      <Sidebar
        currentPage={page}
        onNavigate={handleNavigate}
        appointmentCount={confirmedCount}
      />

      <div className={styles.content}>
        <TopBar page={page} />

        <main className={styles.main}>
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {page === 'dashboard' && (
                <Dashboard
                  appointments={appointments}
                  confirmedCount={confirmedCount}
                  totalDeposits={totalDeposits}
                  onNavigate={handleNavigate}
                />
              )}
              {page === 'book' && (
                <Booking onComplete={handleBookingComplete} />
              )}
              {page === 'appointments' && (
                <Appointments
                  appointments={appointments}
                  onCancel={handleCancel}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
