import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import styles from './DashboardLayout.module.css';

export default function DashboardLayout() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut();
    navigate('/');
  }

  const navItems = [
    { to: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Overview', end: true },
    { to: '/dashboard/jobs', icon: <Briefcase size={18} />, label: 'Job Listings' },
    { to: '/dashboard/applications', icon: <Users size={18} />, label: 'Applications' },
  ];

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <Briefcase size={22} className={styles.logoIcon} />
            <span className={styles.logoText}>JobBoard</span>
          </div>
          <button className={styles.closeSidebar} onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {profile && (
          <div className={styles.businessInfo}>
            <div className={styles.businessAvatar}>
              {profile.business_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className={styles.businessName}>{profile.business_name}</p>
              <p className={styles.businessRole}>{profile.role}</p>
            </div>
          </div>
        )}

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
              <ChevronRight size={14} className={styles.navArrow} />
            </NavLink>
          ))}
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className={styles.content}>
        <header className={styles.topbar}>
          <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className={styles.topbarRight}>
            {profile && (
              <span className={styles.topbarBusiness}>{profile.business_name}</span>
            )}
          </div>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
