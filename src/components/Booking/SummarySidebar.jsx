import React from 'react';
import { motion } from 'framer-motion';
import { MONTHS } from '../../data/constants';
import styles from './SummarySidebar.module.css';

function formatDate(d) {
  if (!d) return null;
  return `${MONTHS[d.month].slice(0, 3).toUpperCase()} ${d.day}, ${d.year}`;
}

export default function SummarySidebar({ booking, step, depositAmount }) {
  const rows = [
    ['SERVICE',    booking.service?.name],
    ['SPECIALIST', booking.doctor?.name],
    ['DATE',       formatDate(booking.date)],
    ['TIME',       booking.time],
    ['DURATION',   booking.service ? `${booking.service.duration} MIN` : null],
  ];

  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.header}>
        <span className={styles.dot} />
        BOOKING_MANIFEST
      </div>

      <div className={styles.body}>
        {rows.map(([key, val]) => (
          <div className={styles.row} key={key}>
            <span className={styles.key}>{key}</span>
            <span className={val ? styles.val : styles.valEmpty}>
              {val || '—'}
            </span>
          </div>
        ))}

        <div className={styles.divider} />

        <div className={styles.row}>
          <span className={styles.key}>CONSULT_FEE</span>
          <span className={booking.service ? styles.val : styles.valEmpty}>
            {booking.service ? `$${booking.service.price}.00` : '—'}
          </span>
        </div>

        {booking.service && (
          <>
            <motion.div
              className={styles.totalBlock}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>DEPOSIT_DUE</span>
                <span className={styles.totalVal}>${depositAmount}.00</span>
              </div>
              <div className={styles.totalNote}>
                30% DEPOSIT · BALANCE_ON_ARRIVAL
              </div>
            </motion.div>
          </>
        )}

        {step < 5 && booking.service && (
          <div className={styles.securityNote}>
            <span className={styles.lockIcon}>🔒</span>
            DATA_ENCRYPTED · STRIPE_PAYMENT_GATEWAY
          </div>
        )}
      </div>
    </motion.div>
  );
}
