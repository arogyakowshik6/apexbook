import React from 'react';
import { motion } from 'framer-motion';
import Button from '../UI/Button';
import { MONTHS } from '../../data/constants';
import styles from './SuccessScreen.module.css';

function formatDate(d) {
  if (!d) return '';
  return `${MONTHS[d.month]} ${d.day}, ${d.year}`;
}

export default function SuccessScreen({ bookingId, booking, onReset }) {
  return (
    <div className={styles.wrapper}>
      <motion.div
        className={styles.ring}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >✓</motion.span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className={styles.title}>BOOKING_CONFIRMED</div>
        <div className={styles.subtitle}>Transaction processed successfully</div>
      </motion.div>

      <motion.div
        className={styles.idBadge}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 }}
      >
        REF: {bookingId}
      </motion.div>

      <motion.div
        className={styles.detailsCard}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <div className={styles.detailsHeader}>
          <span className={styles.dot} /> MANIFEST_SUMMARY
        </div>
        {[
          ['SERVICE',     booking.service?.name],
          ['SPECIALIST',  booking.doctor?.name],
          ['DATE_TIME',   `${formatDate(booking.date)} @ ${booking.time}`],
          ['PATIENT',     booking.patient?.name],
        ].map(([k, v]) => (
          <div className={styles.row} key={k}>
            <span className={styles.key}>{k}</span>
            <span className={styles.val}>{v || '—'}</span>
          </div>
        ))}

        <div className={styles.emailNote}>
          📧 CONFIRMATION_DISPATCHED_TO <strong>{booking.patient?.email || 'N/A'}</strong>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{ width: '100%', maxWidth: 320, marginTop: 24 }}
      >
        <Button variant="primary" fullWidth onClick={onReset}>
          [ + ] INITIATE_NEW_BOOKING
        </Button>
      </motion.div>
    </div>
  );
}
