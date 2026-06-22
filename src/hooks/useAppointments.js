import { useState, useCallback } from 'react';

function generateId() {
  return 'APX-' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

export function useAppointments() {
  const [appointments, setAppointments] = useState([]);

  const addAppointment = useCallback((booking) => {
    const id = generateId();
    const record = {
      id,
      ...booking,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    setAppointments(prev => [record, ...prev]);
    return id;
  }, []);

  const cancelAppointment = useCallback((id) => {
    setAppointments(prev =>
      prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a)
    );
  }, []);

  const confirmedCount   = appointments.filter(a => a.status === 'confirmed').length;
  const cancelledCount   = appointments.filter(a => a.status === 'cancelled').length;
  const totalDeposits    = appointments
    .filter(a => a.status === 'confirmed')
    .reduce((sum, a) => sum + (a.service ? Math.round(a.service.price * 0.3) : 0), 0);

  return {
    appointments,
    addAppointment,
    cancelAppointment,
    confirmedCount,
    cancelledCount,
    totalDeposits,
  };
}
