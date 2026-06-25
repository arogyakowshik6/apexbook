import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { ANALYTICS_MONTHLY, DOCTORS, SERVICE_PERF, SERVICES } from '../data/constants';
import styles from './Analytics.module.css';

const maxBookings = Math.max(...ANALYTICS_MONTHLY.map(m => m.bookings));
const maxRevenue  = Math.max(...ANALYTICS_MONTHLY.map(m => m.revenue));

export default function Analytics() {
  const [metric, setMetric] = useState('bookings');

  const totalRev   = ANALYTICS_MONTHLY.reduce((s, m) => s + m.revenue, 0);
  const totalBook  = ANALYTICS_MONTHLY.reduce((s, m) => s + m.bookings, 0);
  const totalCancel= ANALYTICS_MONTHLY.reduce((s, m) => s + m.cancellations, 0);
  const totalTele  = ANALYTICS_MONTHLY.reduce((s, m) => s + m.telehealth, 0);
  const cancelRate = ((totalCancel / totalBook) * 100).toFixed(1);

  const metricKey = metric;


  return (
    <div className={styles.page}>
      <div className={styles.kpiRow}>
        {[
          { label: 'TOTAL_REVENUE',    value: `£${(totalRev/1000).toFixed(1)}k`, sub: '6-month period', color: 'var(--cyan)' },
          { label: 'TOTAL_BOOKINGS',   value: totalBook,  sub: 'all services',   color: 'var(--green)' },
          { label: 'CANCELLATION_RATE',value: `${cancelRate}%`, sub: 'avg monthly', color: 'var(--amber)' },
          { label: 'TELEHEALTH_APTS',  value: totalTele,  sub: 'virtual sessions',color: '#7c3aed' },
        ].map((k,i) => (
          <motion.div key={k.label} className={styles.kpi}
            initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }}>
            <div className={styles.kpiLabel}>{k.label}</div>
            <div className={styles.kpiValue} style={{ color: k.color }}>{k.value}</div>
            <div className={styles.kpiSub}>▲ {k.sub}</div>
          </motion.div>
        ))}
      </div>

      <Panel title="MONTHLY_TRENDS" code="CHART.BAR">
        <div className={styles.metricToggle}>
          {['bookings','revenue','cancellations','telehealth'].map(m => (
            <button key={m} className={`${styles.toggle} ${metric===m ? styles.toggleActive : ''}`}
              onClick={() => setMetric(m)}>{m.toUpperCase()}</button>
          ))}
        </div>
        <div className={styles.chart}>
          {ANALYTICS_MONTHLY.map((m, i) => {
            const val = m[metricKey];
            const pct = (val / (metricKey === 'revenue' ? maxRevenue : maxBookings)) * 100;
            return (
              <div key={m.month} className={styles.bar}>
                <div className={styles.barLabel}>
                  {metricKey === 'revenue' ? `£${(val/1000).toFixed(1)}k` : val}
                </div>
                <div className={styles.barTrack}>
                  <motion.div className={styles.barFill}
                    initial={{ height: 0 }}
                    animate={{ height: `${pct}%` }}
                    transition={{ delay: i * 0.06, duration: 0.6 }}
                  />
                </div>
                <div className={styles.barMonth}>{m.month}</div>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className={styles.row2}>
        <Panel title="SERVICE_BREAKDOWN" code="ANALYTICS.02">
          {SERVICES.map((s, i) => (
            <div key={s.id} className={styles.svcRow}>
              <div className={styles.svcMeta}>
                <span>{s.icon} {s.name}</span>
                <span className={styles.svcPct}>{SERVICE_PERF[i]}%</span>
              </div>
              <div className={styles.svcTrack}>
                <motion.div className={styles.svcFill}
                  initial={{ width: 0 }}
                  animate={{ width: `${SERVICE_PERF[i]}%` }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6 }}
                />
              </div>
            </div>
          ))}
        </Panel>

        <Panel title="DOCTOR_PERFORMANCE" code="ANALYTICS.03">
          {DOCTORS.map((d, i) => {
            const bookings = [89, 72, 64, 51][i];
            return (
              <div key={d.id} className={styles.docRow}>
                <div className={styles.docAv} style={{ '--ac': d.accent }}>{d.initials}</div>
                <div className={styles.docInfo}>
                  <div className={styles.docName}>{d.name}</div>
                  <div className={styles.docSpec}>{d.specialty}</div>
                </div>
                <div className={styles.docStats}>
                  <span className={styles.docBookings}>{bookings}</span>
                  <span className={styles.docLabel}>APTS</span>
                </div>
              </div>
            );
          })}
        </Panel>
      </div>
    </div>
  );
}
