import { useState, useCallback } from 'react';

const initialBooking = {
  service:  null,
  doctor:   null,
  date:     null,
  time:     null,
  patient:  {},
  payment:  'card',
};

export function useBooking() {
  const [booking, setBooking] = useState(initialBooking);

  const setService = useCallback((service) =>
    setBooking(b => ({ ...b, service })), []);

  const setDoctor = useCallback((doctor) =>
    setBooking(b => ({ ...b, doctor })), []);

  const setDate = useCallback((date) =>
    setBooking(b => ({ ...b, date, time: null })), []);

  const setTime = useCallback((time) =>
    setBooking(b => ({ ...b, time })), []);

  const setPatientField = useCallback((field, value) =>
    setBooking(b => ({ ...b, patient: { ...b.patient, [field]: value } })), []);

  const setPayment = useCallback((payment) =>
    setBooking(b => ({ ...b, payment })), []);

  const resetBooking = useCallback(() =>
    setBooking(initialBooking), []);

  const depositAmount = booking.service
    ? Math.round(booking.service.price * 0.3)
    : 0;

  return {
    booking,
    setService,
    setDoctor,
    setDate,
    setTime,
    setPatientField,
    setPayment,
    resetBooking,
    depositAmount,
  };
}
