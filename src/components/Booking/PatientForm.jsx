import React from 'react';
import FormField, { Input, Select, Textarea } from '../UI/FormField';
import styles from './PatientForm.module.css';

export default function PatientForm({ patient, errors, onChange }) {
  return (
    <div className={styles.grid}>
      <FormField label="FULL_NAME *" error={errors.name}>
        <Input
          placeholder="John Smith"
          value={patient.name || ''}
          error={errors.name}
          onChange={e => onChange('name', e.target.value)}
        />
      </FormField>

      <FormField label="DATE_OF_BIRTH">
        <Input
          type="date"
          value={patient.dob || ''}
          onChange={e => onChange('dob', e.target.value)}
          style={{ colorScheme: 'dark' }}
        />
      </FormField>

      <FormField label="EMAIL_ADDRESS *" error={errors.email}>
        <Input
          type="email"
          placeholder="john@email.com"
          value={patient.email || ''}
          error={errors.email}
          onChange={e => onChange('email', e.target.value)}
        />
      </FormField>

      <FormField label="PHONE_NUMBER *" error={errors.phone}>
        <Input
          placeholder="+1 (555) 000-0000"
          value={patient.phone || ''}
          error={errors.phone}
          onChange={e => onChange('phone', e.target.value)}
        />
      </FormField>

      <FormField label="GENDER">
        <Select
          value={patient.gender || ''}
          onChange={e => onChange('gender', e.target.value)}
        >
          <option value="">SELECT</option>
          <option value="male">MALE</option>
          <option value="female">FEMALE</option>
          <option value="other">OTHER / PREFER NOT TO SAY</option>
        </Select>
      </FormField>

      <FormField label="INSURANCE_PROVIDER">
        <Input
          placeholder="BlueCross, Aetna, etc. (optional)"
          value={patient.insurance || ''}
          onChange={e => onChange('insurance', e.target.value)}
        />
      </FormField>

      <FormField label="REASON_FOR_VISIT *" error={errors.reason} full>
        <Textarea
          placeholder="Briefly describe your symptoms or reason for the appointment..."
          rows={4}
          value={patient.reason || ''}
          error={errors.reason}
          onChange={e => onChange('reason', e.target.value)}
        />
      </FormField>
    </div>
  );
}
