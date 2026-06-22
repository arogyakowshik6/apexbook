import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../../data/constants';
import styles from './ServiceGrid.module.css';

export default function ServiceGrid({ selected, onSelect }) {
  return (
    <div className={styles.grid}>
      {SERVICES.map((s, i) => {
        const isSelected = selected?.id === s.id;
        return (
          <motion.button
            key={s.id}
            className={`${styles.item} ${isSelected ? styles.selected : ''}`}
            onClick={() => onSelect(s)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={styles.topRow}>
              <span className={styles.icon}>{s.icon}</span>
              <span className={styles.code}>{s.code}</span>
            </div>
            <div className={styles.name}>{s.name}</div>
            <div className={styles.meta}>
              <span>{s.duration}min</span>
              <span className={styles.dot}>•</span>
              <span>{s.category}</span>
            </div>
            <div className={styles.availBar}>
              <div className={styles.availTrack}>
                <motion.div
                  className={styles.availFill}
                  initial={{ width: 0 }}
                  animate={{ width: `${s.availability}%` }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.6 }}
                />
              </div>
              <span className={styles.availText}>{s.availability}% AVAIL</span>
            </div>
            <div className={styles.price}>${s.price}</div>

            {isSelected && (
              <motion.div
                className={styles.selectedBadge}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                ✓
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
