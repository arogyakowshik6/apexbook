import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { QUEUE_ITEMS } from '../data/constants';
import styles from './Queue.module.css';

export default function Queue() {
  const [queue, setQueue] = useState(QUEUE_ITEMS);

  function callNext() {
    setQueue(q => {
      const next = [...q];
      if (next.length > 0) {
        next[0] = { ...next[0], status: 'completed' };
        if (next.length > 1) next[1] = { ...next[1], status: 'in-progress' };
      }
      return next.filter(i => i.status !== 'completed');
    });
  }

  const inProgress = queue.find(i => i.status === 'in-progress');
  const waiting    = queue.filter(i => i.status === 'waiting');
  const avgWait    = waiting.length > 0 ? Math.round(waiting.reduce((s,i)=>s+i.wait,0)/waiting.length) : 0;

  return (
    <div className={styles.page}>
      <div className={styles.topRow}>
        <motion.div className={styles.nowServing}
          initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}>
          <div className={styles.nsLabel}>NOW_SERVING</div>
          {inProgress ? (
            <>
              <div className={styles.nsToken}>{inProgress.token}</div>
              <div className={styles.nsName}>{inProgress.name}</div>
              <div className={styles.nsService}>{inProgress.service}</div>
              <motion.div className={styles.nsPulse}
                animate={{ opacity:[1,0.3,1] }} transition={{ duration:1.5, repeat:Infinity }} />
            </>
          ) : (
            <div className={styles.nsEmpty}>QUEUE_EMPTY</div>
          )}
        </motion.div>

        <div className={styles.queueStats}>
          {[
            { label:'WAITING',     value: waiting.length, color:'var(--amber)' },
            { label:'AVG_WAIT',    value:`${avgWait}m`,   color:'var(--cyan)'  },
            { label:'SERVED_TODAY',value:'24',             color:'var(--green)' },
          ].map(s => (
            <div key={s.label} className={styles.qStat}>
              <div className={styles.qStatLabel}>{s.label}</div>
              <div className={styles.qStatValue} style={{ color: s.color }}>{s.value}</div>
            </div>
          ))}
          <button className={styles.callNextBtn} onClick={callNext}>▸ CALL_NEXT</button>
        </div>
      </div>

      <Panel title="LIVE_QUEUE_LEDGER" code={`QUEUE.${queue.length}_PATIENTS`}>
        <AnimatePresence>
          {queue.length === 0 ? (
            <div className={styles.empty}>▤ QUEUE_CLEAR — No patients waiting</div>
          ) : (
            <div className={styles.queueList}>
              {queue.map((item, i) => (
                <motion.div key={item.id}
                  className={`${styles.qItem} ${item.status==='in-progress' ? styles.qItemActive : ''}`}
                  initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
                  exit={{ opacity:0, x:10, height:0 }} transition={{ delay:i*0.04 }}>
                  <div className={styles.qToken}>{item.token}</div>
                  <div className={styles.qPos}>{String(i+1).padStart(2,'0')}</div>
                  <div className={styles.qInfo}>
                    <div className={styles.qName}>{item.name}</div>
                    <div className={styles.qService}>{item.service}</div>
                  </div>
                  <div className={styles.qWait}>
                    <div className={styles.qWaitVal}>{item.status==='in-progress' ? '—' : `~${item.wait}m`}</div>
                    <div className={styles.qWaitLabel}>EST. WAIT</div>
                  </div>
                  <span className={`${styles.qChip} ${item.status==='in-progress' ? styles.qChipActive : styles.qChipWait}`}>
                    {item.status==='in-progress' ? '● IN PROGRESS' : '◌ WAITING'}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </Panel>
    </div>
  );
}
