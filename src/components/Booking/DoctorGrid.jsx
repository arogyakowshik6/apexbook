import React from 'react';
import { motion } from 'framer-motion';
import { DOCTORS } from '../../data/constants';
import styles from './DoctorGrid.module.css';

export default function DoctorGrid({ selected, onSelect }) {
  return (
    <div className={styles.grid}>
      {DOCTORS.map((d, i) => {
        const isSelected = selected?.id === d.id;
        return (
          <motion.button
            key={d.id}
            className={`${styles.card} ${isSelected ? styles.selected : ''}`}
            onClick={() => onSelect(d)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={styles.avatar} style={{ '--accent': d.accent }}>
              {d.initials}
            </div>
            <div className={styles.info}>
              <div className={styles.nameRow}>
                <span className={styles.name}>{d.name}</span>
                {isSelected && <span className={styles.check}>✓</span>}
              </div>
              <div className={styles.spec}>{d.specialty}</div>
              <div className={styles.metaRow}>
                <span className={styles.rating}>★ {d.rating}</span>
                <span className={styles.reviews}>({d.reviews})</span>
                <span className={styles.idCode}>{d.id_code}</span>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
