import React from 'react';
import { motion } from 'framer-motion';
import styles from './StepBar.module.css';

const STEPS = [
  { num: 1, label: 'SERVICE',  code: 'SVC' },
  { num: 2, label: 'DOCTOR',   code: 'DOC' },
  { num: 3, label: 'SCHEDULE', code: 'SCH' },
  { num: 4, label: 'PATIENT',  code: 'PAT' },
  { num: 5, label: 'PAYMENT',  code: 'PAY' },
];

export default function StepBar({ step, onStepClick }) {
  return (
    <div className={styles.wrapper}>
      {STEPS.map((s, i) => {
        const status = step === s.num ? 'active' : step > s.num ? 'done' : 'idle';
        return (
          <React.Fragment key={s.num}>
            <motion.div
              className={`${styles.step} ${styles[status]}`}
              onClick={() => status === 'done' && onStepClick(s.num)}
              whileHover={status === 'done' ? { y: -1 } : {}}
              style={{ cursor: status === 'done' ? 'pointer' : 'default' }}
            >
              <div className={styles.indicator}>
                {status === 'done' ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={styles.checkmark}
                  >✓</motion.span>
                ) : (
                  <span className={styles.num}>{String(s.num).padStart(2, '0')}</span>
                )}
              </div>
              <div className={styles.info}>
                <span className={styles.label}>{s.label}</span>
                <span className={styles.code}>[{s.code}]</span>
              </div>
              {status === 'active' && (
                <motion.div
                  className={styles.activePulse}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>
            {i < STEPS.length - 1 && (
              <div className={`${styles.connector} ${step > s.num ? styles.connectorDone : ''}`}>
                <div className={styles.connectorLine} />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
