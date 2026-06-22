import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../hooks/useBooking';
import StepBar from '../components/Booking/StepBar';
import Panel from '../components/UI/Panel';
import Button from '../components/UI/Button';
import ServiceGrid from '../components/Booking/ServiceGrid';
import DoctorGrid from '../components/Booking/DoctorGrid';
import Calendar from '../components/Booking/Calendar';
import TimeSlots from '../components/Booking/TimeSlots';
import PatientForm from '../components/Booking/PatientForm';
import PaymentPanel from '../components/Booking/PaymentPanel';
import SummarySidebar from '../components/Booking/SummarySidebar';
import SuccessScreen from '../components/Booking/SuccessScreen';
import styles from './Booking.module.css';

export default function Booking({ onComplete }) {
  const {
    booking, setService, setDoctor, setDate, setTime,
    setPatientField, setPayment, resetBooking, depositAmount,
  } = useBooking();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  function canProceed() {
    if (step === 1) return !!booking.service;
    if (step === 2) return !!booking.doctor;
    if (step === 3) return !!(booking.date && booking.time);
    return true;
  }

  function validatePatient() {
    const e = {};
    const p = booking.patient;
    if (!p.name) e.name = 'Full name is required';
    if (!p.email || !/\S+@\S+\.\S+/.test(p.email)) e.email = 'Valid email required';
    if (!p.phone) e.phone = 'Phone number required';
    if (!p.reason) e.reason = 'Please describe your concern';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (step === 4 && !validatePatient()) return;
    setStep(s => s + 1);
  }

  function handlePatientChange(field, value) {
    setPatientField(field, value);
    if (errors[field]) setErrors(e => ({ ...e, [field]: null }));
  }

  async function handleSubmit() {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1600));
    const id = 'APX-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    setBookingId(id);
    onComplete({ ...booking, id });
    setSubmitting(false);
    setStep(6);
  }

  function handleReset() {
    resetBooking();
    setStep(1);
    setErrors({});
    setBookingId(null);
  }

  if (step === 6) {
    return (
      <SuccessScreen
        bookingId={bookingId}
        booking={booking}
        onReset={handleReset}
      />
    );
  }

  return (
    <div>
      <StepBar step={step} onStepClick={setStep} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && (
                <Panel title="SELECT_SERVICE" code="STEP_01/05">
                  <ServiceGrid selected={booking.service} onSelect={setService} />
                </Panel>
              )}

              {step === 2 && (
                <Panel title="SELECT_SPECIALIST" code="STEP_02/05">
                  <DoctorGrid selected={booking.doctor} onSelect={setDoctor} />
                </Panel>
              )}

              {step === 3 && (
                <div className={styles.dualPanel}>
                  <Panel title="SELECT_DATE" code="CAL.GRID">
                    <Calendar selected={booking.date} onSelect={setDate} />
                  </Panel>
                  <Panel title="AVAILABLE_SLOTS" code="SCHED.TABLE">
                    <TimeSlots date={booking.date} selected={booking.time} onSelect={setTime} />
                  </Panel>
                </div>
              )}

              {step === 4 && (
                <Panel title="PATIENT_RECORD" code="STEP_04/05">
                  <PatientForm
                    patient={booking.patient}
                    errors={errors}
                    onChange={handlePatientChange}
                  />
                </Panel>
              )}

              {step === 5 && (
                <Panel title="PAYMENT_GATEWAY" code="STEP_05/05">
                  <div className={styles.depositNote}>
                    A <strong>30% deposit</strong> of{' '}
                    <strong className={styles.depositAmount}>${depositAmount}</strong>{' '}
                    confirms this appointment. Balance due on arrival.
                  </div>
                  <PaymentPanel
                    payment={booking.payment}
                    onSelectPayment={setPayment}
                    patientName={booking.patient?.name}
                  />
                  <Button
                    variant="primary"
                    fullWidth
                    loading={submitting}
                    onClick={handleSubmit}
                    className={styles.submitBtn}
                  >
                    {!submitting && `>> CONFIRM_&_PAY $${depositAmount} DEPOSIT`}
                  </Button>
                </Panel>
              )}
            </motion.div>
          </AnimatePresence>

          {step < 5 && (
            <div className={styles.navRow}>
              {step > 1 ? (
                <Button variant="ghost" onClick={() => setStep(s => s - 1)}>
                  ◂ BACK
                </Button>
              ) : <div />}
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                {step === 4 ? 'PROCEED_TO_PAYMENT ▸' : 'CONTINUE ▸'}
              </Button>
            </div>
          )}

          {step === 5 && (
            <div className={styles.navRow}>
              <Button variant="ghost" onClick={() => setStep(s => s - 1)}>
                ◂ BACK
              </Button>
              <div />
            </div>
          )}
        </div>

        <SummarySidebar booking={booking} step={step} depositAmount={depositAmount} />
      </div>
    </div>
  );
}
