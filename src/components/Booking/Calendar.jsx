import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MONTHS, DAYS_SHORT } from '../../data/constants';
import styles from './Calendar.module.css';

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function Calendar({ selected, onSelect }) {
  const today = new Date();
  const [view, setView] = useState({ month: today.getMonth(), year: today.getFullYear() });

  const daysInMonth = getDaysInMonth(view.year, view.month);
  const firstDay = getFirstDayOfMonth(view.year, view.month);
  const cells = Array(firstDay).fill(null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );

  function isPast(day) {
    const d = new Date(view.year, view.month, day);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return d < t;
  }
  function isWeekend(day) {
    const dow = new Date(view.year, view.month, day).getDay();
    return dow === 0 || dow === 6;
  }
  function isToday(day) {
    return day === today.getDate() && view.month === today.getMonth() && view.year === today.getFullYear();
  }
  function isSelected(day) {
    return selected && selected.day === day && selected.month === view.month && selected.year === view.year;
  }

  function prevMonth() {
    setView(v => v.month === 0 ? { month: 11, year: v.year - 1 } : { month: v.month - 1, year: v.year });
  }
  function nextMonth() {
    setView(v => v.month === 11 ? { month: 0, year: v.year + 1 } : { month: v.month + 1, year: v.year });
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={prevMonth}>◂</button>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${view.month}-${view.year}`}
            className={styles.monthLabel}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
          >
            {MONTHS[view.month].toUpperCase()} <span>{view.year}</span>
          </motion.div>
        </AnimatePresence>
        <button className={styles.navBtn} onClick={nextMonth}>▸</button>
      </div>

      <div className={styles.grid}>
        {DAYS_SHORT.map(d => (
          <div key={d} className={styles.dayLabel}>{d}</div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={i} className={styles.empty} />;
          const disabled = isPast(day) || isWeekend(day);
          const sel = isSelected(day);
          return (
            <motion.button
              key={i}
              className={[
                styles.day,
                disabled ? styles.disabled : '',
                isToday(day) ? styles.today : '',
                sel ? styles.selected : '',
              ].join(' ')}
              onClick={() => !disabled && onSelect({ day, month: view.month, year: view.year })}
              disabled={disabled}
              whileHover={!disabled ? { scale: 1.08 } : {}}
              whileTap={!disabled ? { scale: 0.95 } : {}}
            >
              {day}
            </motion.button>
          );
        })}
      </div>

      <div className={styles.legend}>
        <span><i className={styles.legendToday} /> TODAY</span>
        <span><i className={styles.legendSelected} /> SELECTED</span>
        <span><i className={styles.legendDisabled} /> UNAVAILABLE</span>
      </div>
    </div>
  );
}
