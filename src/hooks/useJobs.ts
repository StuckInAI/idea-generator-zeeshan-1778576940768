import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Job } from '@/types';

export type JobFilters = {
  search?: string;
  employment_type?: string;
  location?: string;
  industry?: string;
};

export function usePublicJobs(filters?: JobFilters) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchJobs() {
      setLoading(true);
      setError(null);
      try {
        let query = supabase
          .from('jobs')
          .select('*, profiles(business_name)')
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (filters?.search) {
          query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
        }
        if (filters?.employment_type) {
          query = query.eq('employment_type', filters.employment_type);
        }
        if (filters?.location) {
          query = query.ilike('location', `%${filters.location}%`);
        }
        if (filters?.industry) {
          query = query.eq('industry', filters.industry);
        }

        const { data, error: err } = await query;
        if (err) throw err;
        setJobs(data || []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [filters?.search, filters?.employment_type, filters?.location, filters?.industry]);

  return { jobs, loading, error };
}

export function useBusinessJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchJobs() {
    setLoading(true);
    setError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error: err } = await supabase
        .from('jobs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (err) throw err;
      setJobs(data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  return { jobs, loading, error, refetch: fetchJobs };
}
