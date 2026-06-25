import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import styles from './Portal.module.css';

const HISTORY = [
  { id:'APX-K3F9PQ', date:'2025-12-01', service:'General Consultation', doctor:'Dr. Sarah Chen',  status:'completed', paid:50  },
  { id:'APX-M7X2LR', date:'2025-11-14', service:'Eye Examination',       doctor:'Dr. James Okafor',status:'completed', paid:75  },
  { id:'APX-T9QW4Z', date:'2025-10-29', service:'Skin Assessment',        doctor:'Dr. Priya Nair',  status:'completed', paid:65  },
];

export default function Portal({ appointments }) {
  const [tab, setTab] = useState('overview');
  const allAppts = [...HISTORY, ...(appointments||[]).map(a => ({
    id: a.id, date: a.date ? `${a.date.year}-${String(a.date.month+1).padStart(2,'0')}-${String(a.date.day).padStart(2,'0')}` : '',
    service: a.service?.name, doctor: a.doctor?.name, status: a.status, paid: a.service ? Math.round(a.service.price * 0.3) : 0,
  }))];

  const totalSpent = allAppts.reduce((s,a) => s + (a.paid||0), 0);

  return (
    <div className={styles.page}>
      <div className={styles.profileBanner}>
        <div className={styles.profileAvatar}>JD</div>
        <div>
          <div className={styles.profileName}>John Doe</div>
          <div className={styles.profileId}>PATIENT ID: ID-8821 · MEMBER SINCE 2024</div>
        </div>
        <div className={styles.profileStats}>
          <div className={styles.pStat}><span>{allAppts.length}</span><span>APPOINTMENTS</span></div>
          <div className={styles.pStat}><span>£{totalSpent}</span><span>TOTAL_SPENT</span></div>
          <div className={styles.pStat}><span>4.9★</span><span>TRUST_SCORE</span></div>
        </div>
      </div>

      <div className={styles.tabs}>
        {['overview','history','receipts','settings'].map(t => (
          <button key={t} className={`${styles.tab} ${tab===t ? styles.tabActive : ''}`}
            onClick={() => setTab(t)}>{t.toUpperCase()}</button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className={styles.overviewGrid}>
          <Panel title="UPCOMING_APPOINTMENTS" code="PORTAL.SCH">
            {appointments && appointments.filter(a=>a.status==='confirmed').length > 0 ? (
              appointments.filter(a=>a.status==='confirmed').slice(0,3).map(a => (
                <div key={a.id} className={styles.upcomingItem}>
                  <div className={styles.upDate}>{a.date ? `${a.date.day}/${a.date.month+1}` : '—'}</div>
                  <div><div className={styles.upService}>{a.service?.name}</div><div className={styles.upDoc}>{a.doctor?.name}</div></div>
                  <span className={styles.upTime}>{a.time}</span>
                </div>
              ))
            ) : (
              <div className={styles.empty}>No upcoming appointments</div>
            )}
          </Panel>
          <Panel title="HEALTH_SUMMARY" code="PORTAL.EHR">
            {[['BLOOD_TYPE','O+'],['ALLERGIES','Penicillin'],['CONDITIONS','Hypertension'],['LAST_VISIT','Dec 01, 2025']].map(([k,v])=>(
              <div key={k} className={styles.summRow}><span className={styles.summKey}>{k}</span><span className={styles.summVal}>{v}</span></div>
            ))}
          </Panel>
        </div>
      )}

      {tab === 'history' && (
        <Panel title="APPOINTMENT_HISTORY" code="PORTAL.LOG">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>REF</th><th>DATE</th><th>SERVICE</th><th>DOCTOR</th><th>STATUS</th><th>PAID</th></tr></thead>
              <tbody>
                {allAppts.map((a,i) => (
                  <motion.tr key={a.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.04}}>
                    <td className={styles.idCell}>{a.id}</td>
                    <td className={styles.mono}>{a.date}</td>
                    <td>{a.service}</td>
                    <td>{a.doctor}</td>
                    <td><span className={`${styles.chip} ${a.status==='completed'||a.status==='confirmed' ? styles.chipOk : styles.chipCancel}`}>{(a.status||'').toUpperCase()}</span></td>
                    <td className={styles.paid}>£{a.paid}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'receipts' && (
        <Panel title="RECEIPTS_&_INVOICES" code="PORTAL.RECV">
          {allAppts.filter(a=>a.status==='completed'||a.status==='confirmed').map((a,i) => (
            <div key={a.id} className={styles.receiptItem}>
              <div><div className={styles.rService}>{a.service}</div><div className={styles.rDate}>{a.date} · {a.id}</div></div>
              <div className={styles.rAmount}>£{a.paid}</div>
              <button className={styles.downloadBtn}>↓ PDF</button>
            </div>
          ))}
        </Panel>
      )}

      {tab === 'settings' && (
        <Panel title="ACCOUNT_SETTINGS" code="PORTAL.CFG">
          <div className={styles.settingsGrid}>
            {[['FULL_NAME','John Doe'],['EMAIL','john.doe@email.com'],['PHONE','+44 7700 900123'],['INSURANCE','BlueCross #BC-8821']].map(([k,v])=>(
              <div key={k} className={styles.settingField}>
                <div className={styles.settingLabel}>{k}</div>
                <div className={styles.settingVal}>{v}</div>
              </div>
            ))}
            <div style={{gridColumn:'1/-1', marginTop:8}}>
              <button className={styles.saveBtn}>SAVE_CHANGES</button>
            </div>
          </div>
        </Panel>
      )}
    </div>
  );
}
