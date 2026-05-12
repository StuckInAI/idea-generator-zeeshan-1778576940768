import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import ApplicationStatusBadge from '@/components/jobs/ApplicationStatusBadge';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { Application } from '@/types';

type ApplicationWithJob = Application & {
  jobs: { title: string; location: string } | null;
};

export default function ApplicationsPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<ApplicationWithJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('applications')
      .select('*, jobs(title, location)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setApplications((data as ApplicationWithJob[]) ?? []);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <Spinner />;

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700 }}>Applications</h1>
        <p style={{ color: 'var(--color-gray-500)', marginTop: '0.25rem' }}>Track applications to your job listings</p>
      </div>
      {applications.length === 0 ? (
        <EmptyState title="No applications yet" description="Applications will appear here once candidates apply to your job listings." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {applications.map((app) => (
            <Link key={app.id} to={`/dashboard/applications/${app.id}`} style={{ textDecoration: 'none' }}>
              <Card padding="md">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <div>
                    <p style={{ fontWeight: 600 }}>{app.applicant_name}</p>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
                      {app.jobs?.title ?? 'Unknown Job'} &middot; {app.jobs?.location ?? ''}
                    </p>
                    <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-400)', marginTop: '0.25rem' }}>
                      Applied {new Date(app.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <ApplicationStatusBadge status={app.status} />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
