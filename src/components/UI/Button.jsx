import React from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',   // 'primary' | 'outline' | 'ghost' | 'danger'
  size = 'md',           // 'sm' | 'md' | 'lg'
  loading = false,
  fullWidth = false,
  className = '',
  type = 'button',
}) {
  return (
    <motion.button
      type={type}
      className={[
        styles.btn,
        styles[variant],
        styles[size],
        fullWidth ? styles.fullWidth : '',
        loading   ? styles.loading   : '',
        className,
      ].join(' ')}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { y: -1 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      transition={{ duration: 0.12 }}
    >
      {loading ? (
        <span className={styles.spinner} />
      ) : children}
    </motion.button>
  );
}
