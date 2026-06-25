import React from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { SERVICES, SERVICE_PERF, CLINICS, QUEUE_ITEMS, MONTHS } from '../data/constants';
import styles from './Dashboard.module.css';

function formatDate(d) {
  if (!d) return '';
  return `${MONTHS[d.month].slice(0,3).toUpperCase()} ${d.day}`;
}

export default function Dashboard({ appointments, confirmedCount, totalDeposits, onNavigate }) {
  const stats = [
    { label:'TOTAL_APPOINTMENTS', value: appointments.length || 0,  sub:'all time',          color:'var(--cyan)',  icon:'▦' },
    { label:'CONFIRMED',          value: confirmedCount || 0,        sub:'active bookings',   color:'var(--green)', icon:'✓' },
    { label:'DEPOSITS',           value:`£${totalDeposits||0}`,     sub:'30% rate collected',color:'var(--amber)', icon:'£' },
    { label:'BRANCHES_ONLINE',    value: CLINICS.filter(c=>c.status==='open').length, sub:'of 4 locations', color:'var(--cyan)', icon:'⬡' },
  ];

  const quickLinks = [
    { label:'ANALYTICS',   icon:'◉', page:'analytics', sub:'View trends' },
    { label:'HEALTH_REC',  icon:'♥', page:'ehr',        sub:'EHR + reminders' },
    { label:'BILLING',     icon:'◫', page:'billing',    sub:'Invoices' },
    { label:'QUEUE',       icon:'▤', page:'queue',      sub:'Live wait times' },
    { label:'CLINICS',     icon:'⬡', page:'clinics',    sub:'All branches' },
    { label:'PORTAL',      icon:'◑', page:'portal',     sub:'Patient self-service' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {stats.map((s,i) => (
          <motion.div key={s.label} className={styles.statCard}
            initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}>
            <div className={styles.statTop}><span style={{color:s.color}}>{s.icon}</span><span className={styles.liveTag}>LIVE</span></div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statValue} style={{color:s.color}}>{s.value}</div>
            <div className={styles.statSub}>▲ {s.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className={styles.quickLinks}>
        {quickLinks.map((q,i) => (
          <motion.button key={q.page} className={styles.quickLink}
            onClick={() => onNavigate(q.page)}
            initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.15+i*0.04 }}
            whileHover={{ y:-2 }}>
            <span className={styles.qlIcon}>{q.icon}</span>
            <span className={styles.qlLabel}>{q.label}</span>
            <span className={styles.qlSub}>{q.sub}</span>
          </motion.button>
        ))}
      </div>

      <div className={styles.row2}>
        <Panel title="SERVICE_PERFORMANCE" code="ANALYTICS.01" delay={0.15}>
          {SERVICES.map((s,i) => (
            <div key={s.id} className={styles.barRow}>
              <div className={styles.barMeta}><span>{s.icon} {s.name}</span><span className={styles.barPct}>{SERVICE_PERF[i]}%</span></div>
              <div className={styles.barTrack}><motion.div className={styles.barFill} initial={{width:0}} animate={{width:`${SERVICE_PERF[i]}%`}} transition={{delay:0.3+i*0.06,duration:0.6}}/></div>
            </div>
          ))}
        </Panel>

        <div className={styles.rightCol}>
          <Panel title="LIVE_QUEUE" code="QUEUE.NOW" delay={0.18}>
            {QUEUE_ITEMS.slice(0,3).map(item => (
              <div key={item.id} className={styles.qRow}>
                <span className={styles.qToken}>{item.token}</span>
                <div><div className={styles.qName}>{item.name}</div><div className={styles.qSvc}>{item.service}</div></div>
                <span className={`${styles.qChip} ${item.status==='in-progress' ? styles.qActive : ''}`}>
                  {item.status==='in-progress' ? '● LIVE' : `~${item.wait}m`}
                </span>
              </div>
            ))}
            <button className={styles.seeAll} onClick={()=>onNavigate('queue')}>VIEW_FULL_QUEUE →</button>
          </Panel>

          <Panel title="BRANCH_STATUS" code="CLINICS.LIVE" delay={0.22}>
            {CLINICS.map(c => (
              <div key={c.id} className={styles.branchRow}>
                <div>
                  <div className={styles.branchName}>{c.name.replace('ApexBook ','')}</div>
                  <div className={styles.branchLoc}>{c.location}</div>
                </div>
                <span className={`${styles.branchStatus} ${c.status==='open' ? styles.branchOpen : styles.branchClosed}`}>
                  {c.status==='open' ? '● OPEN' : '○ CLOSED'}
                </span>
              </div>
            ))}
          </Panel>
        </div>
      </div>

      <Panel title="RECENT_BOOKING_LOG" code="LOG.TAIL" delay={0.3}>
        {appointments.length === 0 ? (
          <div className={styles.empty}>
            <span>▦</span>
            <p>NO_RECORDS_FOUND</p>
            <button className={styles.emptyLink} onClick={() => onNavigate('book')}>INITIATE_FIRST_BOOKING →</button>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>ID</th><th>PATIENT</th><th>SERVICE</th><th>DATE</th><th>STATUS</th></tr></thead>
              <tbody>
                {appointments.slice(0,5).map(a => (
                  <tr key={a.id}>
                    <td className={styles.idCell}>{a.id}</td>
                    <td>{a.patient?.name||'—'}</td>
                    <td>{a.service?.icon} {a.service?.name}</td>
                    <td>{formatDate(a.date)} · {a.time}</td>
                    <td><span className={`${styles.chip} ${a.status==='confirmed'?styles.chipOk:styles.chipCancel}`}>{a.status.toUpperCase()}</span></td>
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
