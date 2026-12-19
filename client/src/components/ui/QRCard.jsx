
import { QRCodeSVG } from 'qrcode.react';
import styles from './QRCard.module.css';

/**
 * QRCard — patient QR preview using the patient ID supplied by the landing page.
 *
 * Props:
 *  patientId : string  (default: '#2847')
 *  bloodType : string  (default: 'O+')
 */
const QRCard = ({ patientId = '#2847', bloodType = 'O+' }) => {
  const qrValue = `qure://patient/${encodeURIComponent(String(patientId).trim())}`;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.logoIcon}>Q</span>
        <span className={styles.logoText}>Qure ID</span>
      </div>

        <div className={styles.qrFrame}>
          <QRCodeSVG
            value={qrValue}
            size={192}
            bgColor="#ffffff"
            fgColor="#17212f"
            level="M"
            title="Patient QR code preview"
          />
        </div>

        <div className={styles.footer}>
          <div>
            <p className={styles.label}>Patient ID</p>
            <p className={styles.patientId}>{patientId}</p>
          </div>
          <div className={styles.bloodGroup}>
            <p className={styles.label}>Blood group</p>
            <p className={styles.bloodType}>{bloodType}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCard;
