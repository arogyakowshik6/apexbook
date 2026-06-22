import React from 'react';
import { motion } from 'framer-motion';
import styles from './TopBar.module.css';

const PAGE_META = {
  dashboard:    { title: 'SYS.DASHBOARD', sub: 'REAL-TIME OVERVIEW' },
  book:         { title: 'NEW.BOOKING',   sub: 'APPOINTMENT SCHEDULER' },
  appointments: { title: 'RECORD.LOG',    sub: 'APPOINTMENT HISTORY'  },
};

export default function TopBar({ page }) {
  const meta = PAGE_META[page] || PAGE_META.dashboard;

  return (
    <motion.header
      className={styles.topbar}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.left}>
        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbRoot}>APEXBOOK</span>
          <span className={styles.breadcrumbSep}>/</span>
          <span className={styles.breadcrumbPage}>{meta.title}</span>
        </div>
        <div className={styles.subtitle}>{meta.sub}</div>
      </div>

      <div className={styles.right}>
        <div className={styles.statusChip}>
          <span className={styles.statusDot}></span>
          CLINIC OPEN · 09:00–17:00
        </div>
        <div className={styles.securityChip}>
          <span>🔐</span> SSL SECURED
        </div>
      </div>
    </motion.header>
  );
}
