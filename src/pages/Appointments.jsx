import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { MONTHS } from '../data/constants';
import styles from './Appointments.module.css';

function formatDate(d) {
  if (!d) return '';
  return `${MONTHS[d.month].slice(0,3).toUpperCase()} ${d.day}, ${d.year}`;
}

const FILTERS = ['all', 'confirmed', 'cancelled'];

export default function Appointments({ appointments, onCancel }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? appointments
    : appointments.filter(a => a.status === filter);

  return (
    <div>
      <div className={styles.filterRow}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.toUpperCase()}
            <span className={styles.filterCount}>
              {f === 'all' ? appointments.length : appointments.filter(a => a.status === f).length}
            </span>
          </button>
        ))}
      </div>

      <Panel title="APPOINTMENT_RECORDS" code={`QUERY.${filter.toUpperCase()}`}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>≡</span>
            <p>NO_{filter !== 'all' ? filter.toUpperCase() + '_' : ''}RECORDS_FOUND</p>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>BOOKING_ID</th>
                  <th>SERVICE</th>
                  <th>SPECIALIST</th>
                  <th>DATE</th>
                  <th>TIME</th>
                  <th>PATIENT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => (
                  <motion.tr
                    key={a.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <td className={styles.idCell}>{a.id}</td>
                    <td>
                      <span className={styles.svcIcon}>{a.service?.icon}</span> {a.service?.name}
                    </td>
                    <td>{a.doctor?.name}</td>
                    <td>{formatDate(a.date)}</td>
                    <td className={styles.mono}>{a.time}</td>
                    <td>{a.patient?.name || '—'}</td>
                    <td>
                      <span className={`${styles.chip} ${a.status === 'confirmed' ? styles.chipOk : styles.chipCancel}`}>
                        {a.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {a.status === 'confirmed' && (
                        <button
                          className={styles.cancelBtn}
                          onClick={() => onCancel(a.id)}
                        >
                          REVOKE
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
