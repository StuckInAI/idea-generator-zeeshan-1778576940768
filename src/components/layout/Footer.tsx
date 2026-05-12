import { Briefcase } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Briefcase size={20} />
          <span>JobBoard</span>
        </div>
        <p className={styles.copy}>&copy; {new Date().getFullYear()} JobBoard. All rights reserved.</p>
      </div>
    </footer>
  );
}
