import React from 'react';
import { motion } from 'framer-motion';
import FormField, { Input } from '../UI/FormField';
import styles from './PaymentPanel.module.css';

const METHODS = [
  { id: 'card',   label: 'CREDIT / DEBIT CARD', icon: '▭' },
  { id: 'paypal', label: 'PAYPAL',               icon: '◐' },
  { id: 'apple',  label: 'APPLE PAY',             icon: '◆' },
];

export default function PaymentPanel({ payment, onSelectPayment, patientName }) {
  function formatCard(e) {
    let v = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = v.match(/.{1,4}/g)?.join(' ') || v;
  }

  return (
    <div>
      {METHODS.map((m, i) => (
        <motion.button
          key={m.id}
          className={`${styles.method} ${payment === m.id ? styles.selected : ''}`}
          onClick={() => onSelectPayment(m.id)}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <div className={styles.radio}>
            {payment === m.id && (
              <motion.div
                className={styles.radioInner}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
            )}
          </div>
          <span className={styles.methodIcon}>{m.icon}</span>
          <span className={styles.methodLabel}>{m.label}</span>
        </motion.button>
      ))}

      {payment === 'card' && (
        <motion.div
          className={styles.cardFields}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
        >
          <FormField label="CARD_NUMBER">
            <Input placeholder="1234 5678 9012 3456" maxLength={19} onInput={formatCard} />
          </FormField>
          <div className={styles.row2}>
            <FormField label="EXPIRY">
              <Input placeholder="MM / YY" maxLength={7} />
            </FormField>
            <FormField label="CVV">
              <Input placeholder="•••" maxLength={4} type="password" />
            </FormField>
          </div>
          <FormField label="NAME_ON_CARD">
            <Input value={patientName || ''} readOnly />
          </FormField>
        </motion.div>
      )}

      {payment !== 'card' && (
        <motion.div
          className={styles.redirect}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {payment === 'paypal'
            ? '>> REDIRECTING_TO_PAYPAL_GATEWAY...'
            : '>> AWAITING_TOUCH_ID_OR_FACE_ID_AUTH...'}
        </motion.div>
      )}

      <div className={styles.secureBadge}>
        <span>🔐</span> SECURED_BY_256BIT_SSL · PCI_DSS_COMPLIANT
      </div>
    </div>
  );
}
