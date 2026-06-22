import React from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { SERVICES, DOCTORS, SERVICE_PERF } from '../data/constants';
import { MONTHS } from '../data/constants';
import styles from './Dashboard.module.css';

function formatDate(d) {
  if (!d) return '';
  return `${MONTHS[d.month].slice(0,3).toUpperCase()} ${d.day}`;
}

const STAT_DEFS = [
  { key: 'total',     label: 'TOTAL_APPOINTMENTS', icon: '▦', suffix: 'all-time' },
  { key: 'confirmed', label: 'CONFIRMED',           icon: '✓', suffix: 'active' },
  { key: 'deposits',  label: 'DEPOSITS_COLLECTED',  icon: '$', suffix: '30% rate', prefix: '$' },
  { key: 'rating',    label: 'AVG_RATING',          icon: '★', suffix: '902 reviews', static: '4.87' },
];

export default function Dashboard({ appointments, confirmedCount, totalDeposits, onNavigate }) {
  const stats = {
    total: appointments.length,
    confirmed: confirmedCount,
    deposits: totalDeposits,
    rating: '4.87',
  };

  return (
    <div className={styles.page}>
      {/* Stats Row */}
      <div className={styles.statsGrid}>
        {STAT_DEFS.map((s, i) => (
          <motion.div
            key={s.key}
            className={styles.statCard}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
          >
            <div className={styles.statTop}>
              <span className={styles.statIcon}>{s.icon}</span>
              <span className={styles.statTag}>LIVE</span>
            </div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statValue}>
              {s.prefix || ''}{s.static || stats[s.key]}
            </div>
            <div className={styles.statFooter}>▲ {s.suffix}</div>
          </motion.div>
        ))}
      </div>

      <div className={styles.row}>
        <Panel title="SERVICE_PERFORMANCE" code="ANALYTICS.01" delay={0.15}>
          {SERVICES.map((s, i) => (
            <div key={s.id} className={styles.barRow}>
              <div className={styles.barMeta}>
                <span>{s.icon} {s.name}</span>
                <span className={styles.barPct}>{SERVICE_PERF[i]}%</span>
              </div>
              <div className={styles.barTrack}>
                <motion.div
                  className={styles.barFill}
                  initial={{ width: 0 }}
                  animate={{ width: `${SERVICE_PERF[i]}%` }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }}
                />
              </div>
            </div>
          ))}
        </Panel>

        <Panel title="ACTIVE_SPECIALISTS" code="STAFF.04" delay={0.2}>
          {DOCTORS.map(d => (
            <div key={d.id} className={styles.docRow}>
              <div className={styles.docAvatar} style={{ '--accent': d.accent }}>
                {d.initials}
              </div>
              <div className={styles.docInfo}>
                <div className={styles.docName}>{d.name}</div>
                <div className={styles.docSpec}>{d.specialty}</div>
              </div>
              <div className={styles.docStats}>
                <div className={styles.docRating}>★ {d.rating}</div>
                <div className={styles.docReviews}>{d.reviews} reviews</div>
              </div>
            </div>
          ))}
        </Panel>
      </div>

      <Panel title="RECENT_BOOKING_LOG" code="LOG.TAIL -n 5" delay={0.3}>
        {appointments.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>▦</span>
            <p>NO_RECORDS_FOUND</p>
            <button className={styles.emptyLink} onClick={() => onNavigate('book')}>
              INITIATE_FIRST_BOOKING →
            </button>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th><th>PATIENT</th><th>SERVICE</th><th>DATE</th><th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0, 5).map(a => (
                  <tr key={a.id}>
                    <td className={styles.idCell}>{a.id}</td>
                    <td>{a.patient?.name || '—'}</td>
                    <td>{a.service?.icon} {a.service?.name}</td>
                    <td>{formatDate(a.date)} · {a.time}</td>
                    <td>
                      <span className={`${styles.chip} ${a.status === 'confirmed' ? styles.chipOk : styles.chipCancel}`}>
                        {a.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
