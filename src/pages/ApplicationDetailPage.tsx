import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, User, Calendar, FileText, ExternalLink } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { ApplicationWithJob, ApplicationStatus } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ApplicationStatusBadge from '@/components/jobs/ApplicationStatusBadge';

export default function ApplicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [application, setApplication] = useState<ApplicationWithJob | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchApplication() {
      if (!id) return;
      try {
        const { data, error: err } = await supabase
          .from('applications')
          .select('*, jobs(id, title, location, employment_type)')
          .eq('id', id)
          .single();
        if (err) throw err;
        setApplication(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load application');
      } finally {
        setLoading(false);
      }
    }
    fetchApplication();
  }, [id]);

  async function updateStatus(status: ApplicationStatus) {
    if (!application) return;
    setUpdating(true);
    try {
      const { error: err } = await supabase
        .from('applications')
        .update({ status })
        .eq('id', application.id);
      if (err) throw err;
      setApplication({ ...application, status });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  }

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;
  if (!application) return <div style={{ padding: '2rem' }}>Application not found.</div>;

  const statuses: ApplicationStatus[] = ['new', 'reviewed', 'interview', 'hired', 'rejected'];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/dashboard/applications" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-gray-600)', textDecoration: 'none', fontSize: '0.875rem' }}>
          <ArrowLeft size={16} /> Back to Applications
        </Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>{application.applicant_name}</h1>
          {application.jobs && (
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9rem' }}>Applied for: <strong>{application.jobs.title}</strong></p>
          )}
        </div>
        <ApplicationStatusBadge status={application.status} />
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <Card padding="md">
          <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>Contact Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <User size={16} style={{ color: 'var(--color-gray-500)' }} />
              <span>{application.applicant_name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={16} style={{ color: 'var(--color-gray-500)' }} />
              <a href={`mailto:${application.applicant_email}`} style={{ color: 'var(--color-primary)' }}>{application.applicant_email}</a>
            </div>
            {application.applicant_phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} style={{ color: 'var(--color-gray-500)' }} />
                <a href={`tel:${application.applicant_phone}`} style={{ color: 'var(--color-primary)' }}>{application.applicant_phone}</a>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={16} style={{ color: 'var(--color-gray-500)' }} />
              <span>Applied: {new Date(application.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </Card>

        {application.cover_letter && (
          <Card padding="md">
            <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>
              <FileText size={16} style={{ display: 'inline', marginRight: 6 }} />
              Cover Letter
            </h2>
            <p style={{ lineHeight: 1.7, color: 'var(--color-gray-700)', whiteSpace: 'pre-wrap' }}>{application.cover_letter}</p>
          </Card>
        )}

        {application.resume_url && (
          <Card padding="md">
            <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>Resume</h2>
            <a href={application.resume_url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-primary)' }}>
              <ExternalLink size={14} /> View Resume
            </a>
          </Card>
        )}

        <Card padding="md">
          <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>Update Status</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {statuses.map((s) => (
              <Button
                key={s}
                size="sm"
                variant={application.status === s ? 'primary' : 'outline'}
                onClick={() => updateStatus(s)}
                loading={updating}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
