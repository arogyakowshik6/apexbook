import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Panel from '../components/UI/Panel';
import { BILLING_RECORDS } from '../data/constants';
import styles from './Billing.module.css';

export default function Billing() {
  const [filter, setFilter] = useState('all');
  const records = filter === 'all' ? BILLING_RECORDS : BILLING_RECORDS.filter(r => r.status === filter);
  const totalPaid    = BILLING_RECORDS.filter(r=>r.status==='paid').reduce((s,r)=>s+r.amount,0);
  const totalPending = BILLING_RECORDS.filter(r=>r.status==='pending').reduce((s,r)=>s+r.amount,0);
  const totalClaimed = BILLING_RECORDS.filter(r=>r.status==='claimed').reduce((s,r)=>s+r.amount,0);

  const statusClass = s => s==='paid' ? styles.chipPaid : s==='pending' ? styles.chipPending : styles.chipClaimed;

  return (
    <div className={styles.page}>
      <div className={styles.summary}>
        {[
          { label:'PAID_INVOICES',    value:`£${totalPaid}`,    color:'var(--green)', bg:'var(--green-muted)',  border:'var(--green-border)' },
          { label:'PENDING_CLAIMS',   value:`£${totalPending}`, color:'var(--amber)', bg:'var(--amber-muted)', border:'rgba(255,179,0,0.25)' },
          { label:'INSURANCE_CLAIMED',value:`£${totalClaimed}`, color:'var(--cyan)',  bg:'var(--cyan-muted)',  border:'var(--cyan-border)' },
        ].map((s,i) => (
          <motion.div key={s.label} className={styles.summaryCard}
            style={{ background: s.bg, borderColor: s.border }}
            initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }}>
            <div className={styles.summaryLabel}>{s.label}</div>
            <div className={styles.summaryValue} style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <Panel title="INVOICE_LEDGER" code="BILLING.TABLE">
        <div className={styles.filterRow}>
          {['all','paid','pending','claimed'].map(f => (
            <button key={f} className={`${styles.fBtn} ${filter===f ? styles.fActive : ''}`}
              onClick={() => setFilter(f)}>{f.toUpperCase()}</button>
          ))}
          <button className={styles.exportBtn}>↓ EXPORT_CSV</button>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr>
              <th>INVOICE_ID</th><th>PATIENT</th><th>SERVICE</th>
              <th>AMOUNT</th><th>INSURANCE</th><th>DATE</th><th>STATUS</th><th>ACTION</th>
            </tr></thead>
            <tbody>
              {records.map((r,i) => (
                <motion.tr key={r.id} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:i*0.04}}>
                  <td className={styles.idCell}>{r.id}</td>
                  <td>{r.patient}</td>
                  <td>{r.service}</td>
                  <td className={styles.amount}>£{r.amount}</td>
                  <td><span className={styles.insuranceBadge}>{r.insurance}</span></td>
                  <td className={styles.mono}>{r.date}</td>
                  <td><span className={`${styles.chip} ${statusClass(r.status)}`}>{r.status.toUpperCase()}</span></td>
                  <td>
                    {r.status === 'pending' && (
                      <button className={styles.claimBtn}>SUBMIT_CLAIM</button>
                    )}
                    {r.status === 'paid' && (
                      <button className={styles.receiptBtn}>VIEW_RECEIPT</button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
