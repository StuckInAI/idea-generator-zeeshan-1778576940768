import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

const EMPLOYMENT_TYPES = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
  { value: 'temporary', label: 'Temporary' },
];

const INDUSTRIES = [
  { value: '', label: 'Select Industry' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'Finance', label: 'Finance' },
  { value: 'Education', label: 'Education' },
  { value: 'Retail', label: 'Retail' },
  { value: 'Hospitality', label: 'Hospitality' },
  { value: 'Construction', label: 'Construction' },
  { value: 'Manufacturing', label: 'Manufacturing' },
  { value: 'Other', label: 'Other' },
];

type FormData = {
  title: string;
  description: string;
  location: string;
  employment_type: string;
  salary_min: string;
  salary_max: string;
  industry: string;
  status: 'active' | 'inactive' | 'draft';
};

export default function JobFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;

  const [form, setForm] = useState<FormData>({
    title: '',
    description: '',
    location: '',
    employment_type: 'full-time',
    salary_min: '',
    salary_max: '',
    industry: '',
    status: 'active',
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditing);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isEditing) return;
    async function fetchJob() {
      const { data, error: err } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();
      if (err) { setError(err.message); setFetchLoading(false); return; }
      if (data) {
        setForm({
          title: data.title,
          description: data.description,
          location: data.location,
          employment_type: data.employment_type,
          salary_min: data.salary_min?.toString() || '',
          salary_max: data.salary_max?.toString() || '',
          industry: data.industry || '',
          status: data.status || 'active',
        });
      }
      setFetchLoading(false);
    }
    fetchJob();
  }, [id, isEditing]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        location: form.location,
        employment_type: form.employment_type,
        salary_min: form.salary_min ? parseInt(form.salary_min) : null,
        salary_max: form.salary_max ? parseInt(form.salary_max) : null,
        industry: form.industry || null,
        status: form.status,
        user_id: user.id,
      };

      if (isEditing) {
        const { error: err } = await supabase.from('jobs').update(payload).eq('id', id);
        if (err) throw err;
      } else {
        const { error: err } = await supabase.from('jobs').insert(payload);
        if (err) throw err;
      }
      navigate('/dashboard/jobs');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save job');
    } finally {
      setLoading(false);
    }
  }

  if (fetchLoading) return <div style={{ padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        {isEditing ? 'Edit Job' : 'Post New Job'}
      </h1>
      <Card padding="lg">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {error && <div style={{ color: 'var(--color-danger)', padding: '0.75rem', background: 'var(--color-danger-light)', borderRadius: 'var(--radius-md)' }}>{error}</div>}

          <Input label="Job Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={6} />
          <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />

          <Select
            label="Employment Type"
            value={form.employment_type}
            onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
            options={EMPLOYMENT_TYPES}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Input label="Min Salary" type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })} placeholder="e.g. 50000" />
            <Input label="Max Salary" type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })} placeholder="e.g. 80000" />
          </div>

          <Select
            label="Industry"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            options={INDUSTRIES}
          />

          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' | 'draft' })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'draft', label: 'Draft' },
            ]}
          />

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <Button variant="outline" type="button" onClick={() => navigate('/dashboard/jobs')}>Cancel</Button>
            <Button type="submit" loading={loading}>{isEditing ? 'Save Changes' : 'Post Job'}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
