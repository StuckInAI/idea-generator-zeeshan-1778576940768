import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, Menu, X, LogIn, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut();
    navigate('/');
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.brand}>
          <Briefcase size={24} className={styles.brandIcon} />
          <span className={styles.brandText}>JobBoard</span>
        </Link>

        <div className={styles.links}>
          <Link to="/" className={`${styles.link} ${isActive('/') ? styles.linkActive : ''}`}>
            Find Jobs
          </Link>
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`${styles.link} ${location.pathname.startsWith('/dashboard') ? styles.linkActive : ''}`}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <button className={styles.btnOutline} onClick={handleLogout}>
                <LogOut size={16} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.btnOutline}>
                <LogIn size={16} />
                Sign In
              </Link>
              <Link to="/register" className={styles.btnPrimary}>
                Post a Job
              </Link>
            </>
          )}
        </div>

        <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/" onClick={() => setMobileOpen(false)} className={styles.mobileLink}>Find Jobs</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className={styles.mobileLink}>Dashboard</Link>
              <button className={styles.mobileLinkBtn} onClick={() => { handleLogout(); setMobileOpen(false); }}>Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)} className={styles.mobileLink}>Sign In</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className={styles.mobileLink}>Post a Job</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
