import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { EHR_RECORDS } from '../data/constants';
import styles from './EHR.module.css';

export default function EHR() {
  const [selected, setSelected] = useState(EHR_RECORDS[0]);
  const [reminderEmail, setReminderEmail] = useState(true);
  const [reminderSMS, setReminderSMS] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.left}>
          <Panel title="PATIENT_HEALTH_RECORDS" code="EHR.SYNC">
            <div className={styles.searchBar}>
              <span className={styles.searchIcon}>⌕</span>
              <input className={styles.searchInput} placeholder="Search by name or EHR ID..." />
            </div>
            <div className={styles.recordList}>
              {EHR_RECORDS.map((r, i) => (
                <motion.button key={r.id}
                  className={`${styles.recordItem} ${selected?.id === r.id ? styles.recordActive : ''}`}
                  onClick={() => setSelected(r)}
                  initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.05 }}>
                  <div className={styles.recAvatar}>{r.patient.split(' ').map(n=>n[0]).join('')}</div>
                  <div>
                    <div className={styles.recName}>{r.patient}</div>
                    <div className={styles.recId}>{r.id} · {r.doctor}</div>
                  </div>
                  <div className={styles.recBlood}>{r.blood}</div>
                </motion.button>
              ))}
            </div>
          </Panel>

          <Panel title="REMINDER_SETTINGS" code="NOTIF.CONFIG" delay={0.1}>
            <div className={styles.reminderRow}>
              <div>
                <div className={styles.remLabel}>EMAIL_REMINDERS</div>
                <div className={styles.remSub}>Confirmation + 24hr reminder</div>
              </div>
              <button className={`${styles.toggle} ${reminderEmail ? styles.toggleOn : ''}`}
                onClick={() => setReminderEmail(v=>!v)}>
                <motion.div className={styles.toggleDot} animate={{ x: reminderEmail ? 18 : 2 }} />
              </button>
            </div>
            <div className={styles.reminderRow}>
              <div>
                <div className={styles.remLabel}>SMS_REMINDERS</div>
                <div className={styles.remSub}>Text 2 hours before appointment</div>
              </div>
              <button className={`${styles.toggle} ${reminderSMS ? styles.toggleOn : ''}`}
                onClick={() => setReminderSMS(v=>!v)}>
                <motion.div className={styles.toggleDot} animate={{ x: reminderSMS ? 18 : 2 }} />
              </button>
            </div>
            <div className={styles.remNote}>
              ✉ Active channels: {[reminderEmail && 'EMAIL', reminderSMS && 'SMS'].filter(Boolean).join(' + ') || 'NONE'}
            </div>
          </Panel>
        </div>

        <div className={styles.right}>
          {selected && (
            <motion.div key={selected.id} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}>
              <Panel title="HEALTH_RECORD_DETAIL" code={selected.id}>
                <div className={styles.ehrHeader}>
                  <div className={styles.ehrAvatar}>{selected.patient.split(' ').map(n=>n[0]).join('')}</div>
                  <div>
                    <div className={styles.ehrName}>{selected.patient}</div>
                    <div className={styles.ehrId}>{selected.id}</div>
                  </div>
                  <span className={styles.ehrSyncBadge}>⟳ SYNCED</span>
                </div>

                <div className={styles.ehrGrid}>
                  {[
                    ['DATE_OF_BIRTH', selected.dob],
                    ['BLOOD_TYPE', selected.blood],
                    ['LAST_VISIT', selected.lastVisit],
                    ['ASSIGNED_DOCTOR', selected.doctor],
                  ].map(([k,v]) => (
                    <div key={k} className={styles.ehrCell}>
                      <div className={styles.ehrCellLabel}>{k}</div>
                      <div className={styles.ehrCellVal}>{v}</div>
                    </div>
                  ))}
                </div>

                <div className={styles.ehrSection}>
                  <div className={styles.ehrSecLabel}>KNOWN_ALLERGIES</div>
                  <div className={styles.tagRow}>
                    {selected.allergies.map(a => (
                      <span key={a} className={`${styles.tag} ${a==='None' ? styles.tagNone : styles.tagAllergy}`}>{a}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.ehrSection}>
                  <div className={styles.ehrSecLabel}>ACTIVE_CONDITIONS</div>
                  <div className={styles.tagRow}>
                    {selected.conditions.map(c => (
                      <span key={c} className={`${styles.tag} ${styles.tagCondition}`}>{c}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.ehrActions}>
                  <button className={styles.actionBtn}>⊕ ADD_NOTE</button>
                  <button className={styles.actionBtn}>↓ EXPORT_PDF</button>
                  <button className={styles.actionBtnPrimary}>⟳ SYNC_WITH_EHR</button>
                </div>
              </Panel>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
