import React from 'react';
import { motion } from 'framer-motion';
import styles from './TopBar.module.css';

const PAGE_META = {
  dashboard:    { title: 'SYS.DASHBOARD',       sub: 'REAL-TIME OVERVIEW'          },
  book:         { title: 'NEW.BOOKING',          sub: 'APPOINTMENT SCHEDULER'       },
  appointments: { title: 'RECORD.LOG',           sub: 'APPOINTMENT HISTORY'         },
  analytics:    { title: 'ANALYTICS.ENGINE',     sub: 'TRENDS & REVENUE INSIGHTS'   },
  ehr:          { title: 'HEALTH_RECORDS.EHR',   sub: 'ELECTRONIC RECORD SYSTEM'    },
  billing:      { title: 'BILLING.LEDGER',       sub: 'INSURANCE & INVOICE MANAGER' },
  queue:        { title: 'QUEUE.MANAGER',        sub: 'REAL-TIME WAIT TIMES'        },
  clinics:      { title: 'MULTI.CLINIC',         sub: 'BRANCH NETWORK OVERVIEW'     },
  telehealth:   { title: 'TELEHEALTH.VC',       sub: 'VIRTUAL CONSULTATION SUITE'  },
  portal:       { title: 'PATIENT.PORTAL',       sub: 'SELF-SERVICE DASHBOARD'      },
};

export default function TopBar({ page }) {
  const meta = PAGE_META[page] || PAGE_META.dashboard;
  return (
    <motion.header className={styles.topbar}
      initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
      <div className={styles.left}>
        <div className={styles.breadcrumb}>
          <span className={styles.root}>APEXBOOK</span>
          <span className={styles.sep}>/</span>
          <span className={styles.page}>{meta.title}</span>
        </div>
        <div className={styles.sub}>{meta.sub}</div>
      </div>
      <div className={styles.right}>
        <div className={styles.statusChip}><span className={styles.statusDot} />CLINIC OPEN · 09:00–17:00</div>
        <div className={styles.secChip}>🔐 SSL SECURED</div>
      </div>
    </motion.header>
  );
}
