import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useBusinessJobs } from '@/hooks/useJobs';
import { Job } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';

export default function JobsManagePage() {
  const { jobs, loading, error, refetch } = useBusinessJobs();

  async function handleDelete(job: Job) {
    if (!confirm(`Delete "${job.title}"?`)) return;
    const { error: err } = await supabase.from('jobs').delete().eq('id', job.id);
    if (err) alert(err.message);
    else refetch();
  }

  async function handleToggleStatus(job: Job) {
    const newStatus = job.status === 'active' ? 'inactive' : 'active';
    const { error: err } = await supabase
      .from('jobs')
      .update({ status: newStatus })
      .eq('id', job.id);
    if (err) alert(err.message);
    else refetch();
  }

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Spinner /></div>;
  if (error) return <div style={{ color: 'var(--color-danger)', padding: '2rem' }}>{error}</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Job Listings</h1>
        <Link to="/dashboard/jobs/new">
          <Button size="sm"><Plus size={16} /> New Job</Button>
        </Link>
      </div>

      {jobs.length === 0 ? (
        <Card padding="lg">
          <div style={{ textAlign: 'center', color: 'var(--color-gray-400)', padding: '2rem' }}>
            No jobs yet. <Link to="/dashboard/jobs/new" style={{ color: 'var(--color-primary)' }}>Post your first job</Link>
          </div>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {jobs.map((job) => (
            <Card key={job.id} padding="md">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 4 }}>
                    <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>{job.title}</h3>
                    <Badge variant={job.status === 'active' ? 'success' : 'neutral'}>{job.status}</Badge>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>{job.location} &bull; {job.employment_type}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggleStatus(job)}
                  >
                    {job.status === 'active' ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Link to={`/dashboard/jobs/${job.id}/edit`}>
                    <Button size="sm" variant="outline"><Pencil size={14} /></Button>
                  </Link>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(job)}><Trash2 size={14} /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
