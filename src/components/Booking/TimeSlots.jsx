import React from 'react';
import { motion } from 'framer-motion';
import { TIME_SLOTS, BLOCKED_SLOTS } from '../../data/constants';
import styles from './TimeSlots.module.css';

export default function TimeSlots({ date, selected, onSelect }) {
  if (!date) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>◷</span>
        <span className={styles.emptyText}>SELECT_DATE_TO_VIEW_SLOTS</span>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {TIME_SLOTS.map((t, i) => {
        const blocked = BLOCKED_SLOTS.includes(t);
        const isSelected = selected === t;
        return (
          <motion.button
            key={t}
            className={[
              styles.slot,
              blocked ? styles.blocked : '',
              isSelected ? styles.selected : '',
            ].join(' ')}
            onClick={() => !blocked && onSelect(t)}
            disabled={blocked}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.02, duration: 0.2 }}
            whileHover={!blocked ? { y: -2 } : {}}
            whileTap={!blocked ? { scale: 0.96 } : {}}
          >
            <span className={styles.time}>{t}</span>
            <span className={styles.status}>
              {blocked ? 'BOOKED' : isSelected ? 'SELECTED' : 'OPEN'}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
