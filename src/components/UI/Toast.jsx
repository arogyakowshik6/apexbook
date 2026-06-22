import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Toast.module.css';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const icons = { success: '✓', error: '✕', info: '◎' };

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className={`${styles.toast} ${styles[type]}`}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        >
          <span className={styles.icon}>{icons[type]}</span>
          <span className={styles.message}>{message}</span>
          <button className={styles.close} onClick={onClose}>✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
