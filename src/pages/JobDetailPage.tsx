import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Building2, ArrowLeft, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Job } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Spinner from '@/components/ui/Spinner';
import styles from './JobDetailPage.module.css';

function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return 'Not specified';
  if (min && max) return `$${min.toLocaleString()} – $${max.toLocaleString()}`;
  if (min) return `From $${min.toLocaleString()}`;
  return `Up to $${max?.toLocaleString()}`;
}

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    applicant_name: '',
    applicant_email: '',
    applicant_phone: '',
    cover_letter: '',
  });

  useEffect(() => {
    async function fetchJob() {
      if (!id) return;
      try {
        const { data, error: err } = await supabase
          .from('jobs')
          .select('*, profiles(business_name)')
          .eq('id', id)
          .single();
        if (err) throw err;
        setJob(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load job');
      } finally {
        setLoading(false);
      }
    }
    fetchJob();
  }, [id]);

  async function handleApply(e: React.FormEvent) {
    e.preventDefault();
    if (!job) return;
    setSubmitting(true);
    try {
      const { error: err } = await supabase
        .from('applications')
        .insert({
          job_id: job.id,
          applicant_name: form.applicant_name,
          applicant_email: form.applicant_email,
          applicant_phone: form.applicant_phone || null,
          cover_letter: form.cover_letter || null,
          status: 'new',
        });
      if (err) throw err;
      setSubmitted(true);
      setShowApplyForm(false);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className={styles.centered}>
        <Spinner />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className={styles.container}>
        <p style={{ color: 'var(--color-danger)' }}>{error ?? 'Job not found.'}</p>
        <Link to="/">Back to jobs</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to Jobs
      </Link>

      <div className={styles.layout}>
        <div className={styles.main}>
          <Card padding="lg">
            <div className={styles.jobHeader}>
              <div>
                <h1 className={styles.title}>{job.title}</h1>
                {job.profiles && (
                  <div className={styles.company}>
                    <Building2 size={16} />
                    <span>{job.profiles.business_name}</span>
                  </div>
                )}
              </div>
              <Badge variant="success">{job.employment_type.replace('-', ' ')}</Badge>
            </div>

            <div className={styles.meta}>
              <span className={styles.metaItem}><MapPin size={15} />{job.location}</span>
              <span className={styles.metaItem}><DollarSign size={15} />{formatSalary(job.salary_min, job.salary_max)}</span>
              <span className={styles.metaItem}><Clock size={15} />Posted {new Date(job.created_at).toLocaleDateString()}</span>
            </div>

            {job.industry && <Badge variant="neutral">{job.industry}</Badge>}

            <hr className={styles.divider} />

            <div className={styles.description}>
              <h2>Job Description</h2>
              <p>{job.description}</p>
            </div>

            {submitted ? (
              <div className={styles.successMsg}>
                ✅ Your application has been submitted successfully!
              </div>
            ) : (
              <div className={styles.applySection}>
                {!showApplyForm ? (
                  <Button onClick={() => setShowApplyForm(true)}>
                    <Send size={16} /> Apply Now
                  </Button>
                ) : (
                  <form onSubmit={handleApply} className={styles.applyForm}>
                    <h3>Apply for {job.title}</h3>
                    <Input
                      label="Full Name"
                      value={form.applicant_name}
                      onChange={(e) => setForm({ ...form, applicant_name: e.target.value })}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={form.applicant_email}
                      onChange={(e) => setForm({ ...form, applicant_email: e.target.value })}
                      required
                    />
                    <Input
                      label="Phone Number (optional)"
                      type="tel"
                      value={form.applicant_phone}
                      onChange={(e) => setForm({ ...form, applicant_phone: e.target.value })}
                    />
                    <Textarea
                      label="Cover Letter (optional)"
                      value={form.cover_letter}
                      onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                      rows={5}
                    />
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <Button type="submit" loading={submitting}>
                        Submit Application
                      </Button>
                      <Button variant="outline" onClick={() => setShowApplyForm(false)} type="button">
                        Cancel
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
