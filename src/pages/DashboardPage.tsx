import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, TrendingUp, Plus, ArrowRight, Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { Job, Application } from '@/types';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ApplicationStatusBadge from '@/components/jobs/ApplicationStatusBadge';
import Spinner from '@/components/ui/Spinner';

type DashboardStats = {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  newApplications: number;
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    newApplications: 0,
  });
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [recentApplications, setRecentApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function fetchDashboardData() {
      try {
        const { data: jobs } = await supabase
          .from('jobs')
          .select('*')
          .eq('user_id', user!.id)
          .order('created_at', { ascending: false })
          .limit(5);

        const jobIds = (jobs || []).map((j: Job) => j.id);

        let applications: Application[] = [];
        if (jobIds.length > 0) {
          const { data: appData } = await supabase
            .from('applications')
            .select('*')
            .in('job_id', jobIds)
            .order('created_at', { ascending: false })
            .limit(10);
          applications = appData || [];
        }

        const allJobs = jobs || [];
        setStats({
          totalJobs: allJobs.length,
          activeJobs: allJobs.filter((j: Job) => j.status === 'active').length,
          totalApplications: applications.length,
          newApplications: applications.filter((a: Application) => a.status === 'new').length,
        });
        setRecentJobs(allJobs.slice(0, 3));
        setRecentApplications(applications.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <Spinner />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Jobs', value: stats.totalJobs, icon: <Briefcase size={22} />, color: 'var(--color-primary)' },
    { label: 'Active Jobs', value: stats.activeJobs, icon: <Eye size={22} />, color: 'var(--color-success)' },
    { label: 'Total Applications', value: stats.totalApplications, icon: <Users size={22} />, color: 'var(--color-secondary)' },
    { label: 'New Applications', value: stats.newApplications, icon: <TrendingUp size={22} />, color: 'var(--color-warning)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Dashboard Overview</h1>
        <Link to="/dashboard/jobs/new">
          <Button size="sm">
            <Plus size={16} /> Post New Job
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        {statCards.map((s) => (
          <Card key={s.label} padding="md">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span style={{ color: s.color }}>{s.icon}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>{s.label}</span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-gray-900)' }}>{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Recent Jobs */}
      <Card padding="md">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Recent Job Listings</h2>
          <Link to="/dashboard/jobs" style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
            View All <ArrowRight size={14} />
          </Link>
        </div>
        {recentJobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-gray-400)' }}>
            No jobs posted yet. <Link to="/dashboard/jobs/new" style={{ color: 'var(--color-primary)' }}>Post your first job</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentJobs.map((job) => (
              <div key={job.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--color-gray-50)', borderRadius: 'var(--radius-md)', gap: '1rem' }}>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontWeight: 600, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.title}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>{job.location}</p>
                </div>
                <Badge variant={job.status === 'active' ? 'success' : 'neutral'}>
                  {job.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recent Applications */}
      <Card padding="md">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontWeight: 600, fontSize: '1.1rem' }}>Recent Applications</h2>
          <Link to="/dashboard/applications" style={{ fontSize: '0.85rem', color: 'var(--color-primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
            View All <ArrowRight size={14} />
          </Link>
        </div>
        {recentApplications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-gray-400)' }}>No applications yet.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentApplications.map((app) => (
              <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'var(--color-gray-50)', borderRadius: 'var(--radius-md)', gap: '1rem' }}>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontWeight: 600, marginBottom: 2 }}>{app.applicant_name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>{app.applicant_email}</p>
                </div>
                <ApplicationStatusBadge status={app.status} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
