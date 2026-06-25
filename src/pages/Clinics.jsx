import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { CLINICS, DOCTORS } from '../data/constants';
import styles from './Clinics.module.css';

export default function Clinics() {
  const [selected, setSelected] = useState(CLINICS[0]);

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <div>
          <Panel title="BRANCH_NETWORK" code="MULTI.CLINIC">
            <div className={styles.clinicGrid}>
              {CLINICS.map((c, i) => (
                <motion.button key={c.id}
                  className={`${styles.clinicCard} ${selected?.id===c.id ? styles.clinicActive : ''} ${c.status==='closed' ? styles.clinicClosed : ''}`}
                  onClick={() => setSelected(c)}
                  initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}>
                  <div className={styles.clinicTop}>
                    <div>
                      <div className={styles.clinicName}>{c.name}</div>
                      <div className={styles.clinicLoc}>◎ {c.location}</div>
                    </div>
                    <span className={`${styles.statusDot} ${c.status==='open' ? styles.statusOpen : styles.statusClosed}`}>
                      {c.status==='open' ? '● OPEN' : '○ CLOSED'}
                    </span>
                  </div>
                  <div className={styles.clinicStats}>
                    <div className={styles.cStat}><span>{c.patients}</span><span>PATIENTS</span></div>
                    <div className={styles.cStat}><span>{c.staff}</span><span>STAFF</span></div>
                    <div className={styles.cStat}><span>★{c.rating}</span><span>RATING</span></div>
                    <div className={styles.cStat}><span>{c.queue}</span><span>IN_QUEUE</span></div>
                  </div>
                </motion.button>
              ))}
            </div>
          </Panel>
        </div>

        <div>
          {selected && (
            <motion.div key={selected.id} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }}>
              <Panel title="BRANCH_DETAIL" code={`CLINIC.${selected.id}`}>
                <div className={styles.detailHeader}>
                  <div className={styles.detailName}>{selected.name}</div>
                  <div className={styles.detailLoc}>{selected.location}</div>
                </div>
                <div className={styles.detailGrid}>
                  {[['TOTAL_PATIENTS',selected.patients],['ACTIVE_STAFF',selected.staff],['AVG_RATING',`★ ${selected.rating}`],['QUEUE_NOW',selected.queue]].map(([k,v]) => (
                    <div key={k} className={styles.detailCell}>
                      <div className={styles.detailCellLabel}>{k}</div>
                      <div className={styles.detailCellVal}>{v}</div>
                    </div>
                  ))}
                </div>
                <div className={styles.staffSection}>
                  <div className={styles.staffLabel}>ASSIGNED_SPECIALISTS</div>
                  {DOCTORS.filter(d => d.clinic === selected.name.replace('ApexBook ',''))
                    .map(d => (
                    <div key={d.id} className={styles.staffRow}>
                      <div className={styles.staffAv} style={{'--ac':d.accent}}>{d.initials}</div>
                      <div>
                        <div className={styles.staffName}>{d.name}</div>
                        <div className={styles.staffSpec}>{d.specialty}</div>
                      </div>
                      {d.telehealth && <span className={styles.teleBadge}>📹 TELEHEALTH</span>}
                    </div>
                  ))}
                  {DOCTORS.filter(d=>d.clinic===selected.name.replace('ApexBook ','')).length===0 && (
                    <div className={styles.noStaff}>No specialists assigned to this branch</div>
                  )}
                </div>
              </Panel>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
