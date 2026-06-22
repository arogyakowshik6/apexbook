import React from 'react';
import { motion } from 'framer-motion';
import styles from './Panel.module.css';

export default function Panel({ title, code, children, className = '', delay = 0, accent }) {
  return (
    <motion.div
      className={`${styles.panel} ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      style={accent ? { '--panel-accent': accent } : {}}
    >
      {/* Top border accent */}
      <div className={styles.topAccent} />

      {title && (
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.headerDash}>▸</span>
            <span className={styles.headerTitle}>{title}</span>
          </div>
          {code && (
            <span className={styles.headerCode}>{code}</span>
          )}
        </div>
      )}

      <div className={styles.body}>
        {children}
      </div>

      {/* Corner decorations */}
      <div className={styles.cornerTL} />
      <div className={styles.cornerBR} />
    </motion.div>
  );
}
