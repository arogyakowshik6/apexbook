import React from 'react';
import styles from './FormField.module.css';

export default function FormField({ label, error, children, full = false }) {
  return (
    <div className={`${styles.group} ${full ? styles.full : ''}`}>
      {label && <label className={styles.label}>{label}</label>}
      {children}
      {error && <span className={styles.error}>⚠ {error}</span>}
    </div>
  );
}

export function Input({ error, ...props }) {
  return (
    <input
      className={`${styles.input} ${error ? styles.inputError : ''}`}
      {...props}
    />
  );
}

export function Select({ error, children, ...props }) {
  return (
    <select
      className={`${styles.input} ${styles.select} ${error ? styles.inputError : ''}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({ error, ...props }) {
  return (
    <textarea
      className={`${styles.input} ${styles.textarea} ${error ? styles.inputError : ''}`}
      {...props}
    />
  );
}
