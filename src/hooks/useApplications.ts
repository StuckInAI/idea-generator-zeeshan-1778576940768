import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Application, ApplicationStatus } from '@/types';

export function useApplications(jobId?: string, businessId?: string) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    if (!supabase) {
      setApplications([]);
      setLoading(false);
      return;
    }
    setLoading(true);

    let query = supabase
      .from('applications')
      .select('*, jobs(title, business_id)')
      .order('created_at', { ascending: false });

    if (jobId) query = query.eq('job_id', jobId);
    if (businessId && !jobId) {
      query = query.eq('jobs.business_id', businessId);
    }

    const { data, error: err } = await query;
    if (err) setError(err.message);
    else setApplications(data ?? []);
    setLoading(false);
  }, [jobId, businessId]);

  useEffect(() => { fetchApplications(); }, [fetchApplications]);

  async function updateStatus(applicationId: string, status: ApplicationStatus) {
    if (!supabase) return;
    await supabase
      .from('applications')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', applicationId);
    fetchApplications();
  }

  async function updateNotes(applicationId: string, notes: string) {
    if (!supabase) return;
    await supabase
      .from('applications')
      .update({ notes, updated_at: new Date().toISOString() })
      .eq('id', applicationId);
    fetchApplications();
  }

  return { applications, loading, error, refetch: fetchApplications, updateStatus, updateNotes };
}
