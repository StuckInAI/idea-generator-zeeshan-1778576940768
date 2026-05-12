import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './AuthPage.module.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
    business_name: '',
    role: 'recruiter' as 'admin' | 'recruiter',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setError('Supabase is not configured.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            business_name: form.business_name,
            role: form.role,
          },
        },
      });
      if (err) throw err;
      navigate('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Card padding="lg">
          <div className={styles.header}>
            <UserPlus size={32} className={styles.headerIcon} />
            <h1 className={styles.title}>Create Account</h1>
            <p className={styles.subtitle}>Start posting jobs for your business</p>
          </div>
          {error && <div className={styles.error}>{error}</div>}
          <form onSubmit={handleRegister} className={styles.form}>
            <Input
              label="Business Name"
              value={form.business_name}
              onChange={(e) => setForm({ ...form, business_name: e.target.value })}
              required
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              minLength={6}
              autoComplete="new-password"
            />
            <Select
              label="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as 'admin' | 'recruiter' })}
              options={[
                { value: 'recruiter', label: 'Recruiter' },
                { value: 'admin', label: 'Admin' },
              ]}
            />
            <Button type="submit" loading={loading} fullWidth>
              Create Account
            </Button>
          </form>
          <p className={styles.footer}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
