import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { DOCTORS } from '../data/constants';
import styles from './Telehealth.module.css';

const TELE_DOCTORS = DOCTORS.filter(d => d.telehealth);

const SESSIONS = [
  { id:'TLH-001', patient:'John Doe',    doctor:'Dr. Sarah Chen',  time:'09:00', date:'Today',      status:'upcoming', duration:30 },
  { id:'TLH-002', patient:'Emma Wilson', doctor:'Dr. Priya Nair',  time:'11:30', date:'Today',      status:'in-progress', duration:30 },
  { id:'TLH-003', patient:'Carlos Diaz', doctor:'Dr. Sarah Chen',  time:'14:00', date:'Tomorrow',   status:'upcoming', duration:45 },
];

function MockVideoUI({ session, onEnd }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(elapsed / 60)).padStart(2,'0');
  const ss = String(elapsed % 60).padStart(2,'0');

  return (
    <motion.div className={styles.videoRoom}
      initial={{ opacity:0, scale:.97 }} animate={{ opacity:1, scale:1 }}>
      <div className={styles.videoTop}>
        <span className={styles.videoId}>{session.id}</span>
        <span className={styles.videoTimer}>⏱ {mm}:{ss}</span>
        <span className={styles.videoLive}>● LIVE</span>
      </div>
      <div className={styles.videoStage}>
        <div className={styles.remoteVideo}>
          <div className={styles.remoteAvatar}>
            {session.doctor.split(' ').filter((_,i)=>i>0).map(n=>n[0]).join('')}
          </div>
          <div className={styles.remoteName}>{session.doctor}</div>
          <div className={styles.remoteLabel}>REMOTE — AUDIO ACTIVE</div>
        </div>
        <div className={styles.selfVideo}>
          <div className={styles.selfInitials}>JD</div>
          <div className={styles.selfLabel}>YOU</div>
        </div>
      </div>
      <div className={styles.videoControls}>
        {[{icon:'🎤',label:'MIC'},{icon:'📹',label:'CAM'},{icon:'🖥',label:'SHARE'},{icon:'💬',label:'CHAT'}].map(c => (
          <button key={c.label} className={styles.ctrlBtn}>
            <span>{c.icon}</span><span className={styles.ctrlLabel}>{c.label}</span>
          </button>
        ))}
        <button className={styles.endBtn} onClick={onEnd}>✕ END_CALL</button>
      </div>
    </motion.div>
  );
}

export default function Telehealth() {
  const [activeSession, setActiveSession] = useState(null);

  return (
    <div className={styles.page}>
      <AnimatePresence mode="wait">
        {activeSession ? (
          <MockVideoUI key="video" session={activeSession} onEnd={() => setActiveSession(null)} />
        ) : (
          <motion.div key="list" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className={styles.listView}>
            <div className={styles.topRow}>
              <div className={styles.kpis}>
                {[
                  { label:'SESSIONS_TODAY',  value:'3',    color:'var(--cyan)'  },
                  { label:'IN_PROGRESS',     value:'1',    color:'var(--green)' },
                  { label:'AVG_DURATION',    value:'34m',  color:'var(--amber)' },
                  { label:'TELEHEALTH_RATE', value:'38%',  color:'#7c3aed'      },
                ].map((k,i) => (
                  <motion.div key={k.label} className={styles.kpi}
                    initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.07}}>
                    <div className={styles.kpiLabel}>{k.label}</div>
                    <div className={styles.kpiValue} style={{color:k.color}}>{k.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className={styles.cols}>
              <Panel title="SCHEDULED_SESSIONS" code="TELE.QUEUE">
                <div className={styles.sessionList}>
                  {SESSIONS.map((s,i) => (
                    <motion.div key={s.id} className={`${styles.sessionCard} ${s.status==='in-progress'?styles.sessionLive:''}`}
                      initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*.06}}>
                      <div className={styles.sessionTop}>
                        <span className={styles.sessionId}>{s.id}</span>
                        <span className={`${styles.sessionChip} ${s.status==='in-progress'?styles.chipLive:styles.chipUpcoming}`}>
                          {s.status==='in-progress'?'● LIVE':'◌ UPCOMING'}
                        </span>
                      </div>
                      <div className={styles.sessionPatient}>{s.patient}</div>
                      <div className={styles.sessionMeta}>{s.doctor} · {s.date} at {s.time} · {s.duration}min</div>
                      <div className={styles.sessionActions}>
                        <button className={styles.joinBtn} onClick={() => setActiveSession(s)}>
                          {s.status==='in-progress' ? '▸ REJOIN_SESSION' : '▸ LAUNCH_SESSION'}
                        </button>
                        <button className={styles.linkBtn}>🔗 COPY_LINK</button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Panel>

              <Panel title="TELEHEALTH_SPECIALISTS" code="TELE.STAFF">
                {TELE_DOCTORS.map((d,i) => (
                  <motion.div key={d.id} className={styles.docCard}
                    initial={{opacity:0,x:8}} animate={{opacity:1,x:0}} transition={{delay:i*.08}}>
                    <div className={styles.docAv} style={{'--ac':d.accent}}>{d.initials}</div>
                    <div className={styles.docInfo}>
                      <div className={styles.docName}>{d.name}</div>
                      <div className={styles.docSpec}>{d.specialty}</div>
                      <div className={styles.docBadges}>
                        <span className={styles.badge}>📹 TELEHEALTH_ENABLED</span>
                        <span className={styles.badge}>{d.clinic}_CLINIC</span>
                      </div>
                    </div>
                    <div className={styles.docRating}>★ {d.rating}</div>
                  </motion.div>
                ))}
                <div className={styles.infoBox}>
                  🔒 All sessions are end-to-end encrypted. Secure video links expire after 24 hours.
                </div>
              </Panel>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
