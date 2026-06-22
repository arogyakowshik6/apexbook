import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/constants';
import styles from './Sidebar.module.css';

export default function Sidebar({ currentPage, onNavigate, appointmentCount }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pad = n => String(n).padStart(2, '0');
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  const dateStr = time.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Logo */}
      <div className={styles.logo}>
        <div className={styles.logoMark}>
          <span className={styles.logoIcon}>⚕</span>
        </div>
        <div>
          <div className={styles.logoText}>APEX<span>BOOK</span></div>
          <div className={styles.logoSub}>CLINICAL OS v2.4.1</div>
        </div>
      </div>

      {/* System Status */}
      <div className={styles.statusBar}>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>SYS.CLOCK</span>
          <span className={styles.statusValue}>{timeStr}</span>
        </div>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>DATE</span>
          <span className={styles.statusValue}>{dateStr}</span>
        </div>
        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>STATUS</span>
          <span className={styles.statusOnline}>● ONLINE</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navLabel}>{'// NAVIGATION'}</div>
        {NAV_ITEMS.map((item, i) => {
          const isActive = currentPage === item.id;
          return (
            <motion.button
              key={item.id}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
            >
              <span className={styles.navIndex}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.navIcon}>{item.icon}</span>
              <div className={styles.navContent}>
                <span className={styles.navLabel2}>{item.label}</span>
                <span className={styles.navSub}>{item.sub}</span>
              </div>
              {item.id === 'appointments' && appointmentCount > 0 && (
                <span className={styles.navBadge}>{appointmentCount}</span>
              )}
              {isActive && (
                <motion.div
                  className={styles.navActiveBar}
                  layoutId="activeBar"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* System Info */}
      <div className={styles.sysInfo}>
        <div className={styles.sysInfoLabel}>{'// SYSTEM'}</div>
        <div className={styles.sysRow}>
          <span>NODE</span><span className={styles.sysVal}>UK-LONDON-01</span>
        </div>
        <div className={styles.sysRow}>
          <span>UPTIME</span><span className={styles.sysVal}>99.98%</span>
        </div>
        <div className={styles.sysRow}>
          <span>ENCRYPTION</span><span className={styles.sysVal}>AES-256</span>
        </div>
      </div>

      {/* User */}
      <div className={styles.user}>
        <div className={styles.userAvatar}>JD</div>
        <div>
          <div className={styles.userName}>John Doe</div>
          <div className={styles.userRole}>PATIENT // ID-8821</div>
        </div>
        <div className={styles.userStatus}>●</div>
      </div>
    </motion.aside>
  );
}
