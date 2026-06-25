import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/constants';
import styles from './Sidebar.module.css';

export default function Sidebar({ currentPage, onNavigate, appointmentCount }) {
  const [time, setTime] = useState(new Date());
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pad = n => String(n).padStart(2, '0');
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  const dateStr = time.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' }).toUpperCase();

  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: -260 }}
      animate={{ x: 0, width: collapsed ? 60 : 240 }}
      transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
    >
      <div className={styles.logo}>
        {!collapsed && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} className={styles.logoText}>
            APEX<span>BOOK</span>
            <div className={styles.logoSub}>CLINICAL OS v3.0</div>
          </motion.div>
        )}
        <button className={styles.collapseBtn} onClick={() => setCollapsed(c => !c)}>
          {collapsed ? '▸' : '◂'}
        </button>
      </div>

      {!collapsed && (
        <div className={styles.statusBar}>
          <div className={styles.statusRow}><span className={styles.statusLabel}>CLOCK</span><span className={styles.statusValue}>{timeStr}</span></div>
          <div className={styles.statusRow}><span className={styles.statusLabel}>DATE</span><span className={styles.statusValue}>{dateStr}</span></div>
          <div className={styles.statusRow}><span className={styles.statusLabel}>STATUS</span><span className={styles.statusOnline}>● ONLINE</span></div>
        </div>
      )}

      <nav className={styles.nav}>
        {!collapsed && <div className={styles.navSectionLabel}>{'// MAIN'}</div>}
        {NAV_ITEMS.slice(0,3).map((item, i) => {
          const isActive = currentPage === item.id;
          return (
            <motion.button key={item.id} className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              onClick={() => onNavigate(item.id)} whileHover={{ x: collapsed ? 0 : 3 }} whileTap={{ scale: 0.97 }}>
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <div className={styles.navContent}><span className={styles.navLabel}>{item.label}</span><span className={styles.navSub}>{item.sub}</span></div>}
              {!collapsed && item.id === 'appointments' && appointmentCount > 0 && (
                <span className={styles.navBadge}>{appointmentCount}</span>
              )}
              {isActive && <motion.div className={styles.navActiveBar} layoutId="activeBar" transition={{ type:'spring', stiffness:400, damping:35 }} />}
            </motion.button>
          );
        })}

        {!collapsed && <div className={styles.navSectionLabel} style={{marginTop:12}}>{'// CLINICAL'}</div>}
        {NAV_ITEMS.slice(3).map((item) => {
          const isActive = currentPage === item.id;
          return (
            <motion.button key={item.id} className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              onClick={() => onNavigate(item.id)} whileHover={{ x: collapsed ? 0 : 3 }} whileTap={{ scale: 0.97 }}>
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <div className={styles.navContent}><span className={styles.navLabel}>{item.label}</span><span className={styles.navSub}>{item.sub}</span></div>}
              {isActive && <motion.div className={styles.navActiveBar} layoutId="activeBar" transition={{ type:'spring', stiffness:400, damping:35 }} />}
            </motion.button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className={styles.user}>
          <div className={styles.userAvatar}>JD</div>
          <div><div className={styles.userName}>John Doe</div><div className={styles.userRole}>PATIENT // ID-8821</div></div>
          <div className={styles.userStatus}>●</div>
        </div>
      )}
    </motion.aside>
  );
}
