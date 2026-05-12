import { useState } from 'react';
import { Search, Briefcase } from 'lucide-react';
import { usePublicJobs, JobFilters } from '@/hooks/useJobs';
import { isSupabaseConfigured } from '@/lib/supabase';
import JobCard from '@/components/jobs/JobCard';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import styles from './JobBoardPage.module.css';

const EMPLOYMENT_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
  { value: 'temporary', label: 'Temporary' },
];

const INDUSTRIES = [
  { value: '', label: 'All Industries' },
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

export default function JobBoardPage() {
  const [filters, setFilters] = useState<JobFilters>({
    search: '',
    employment_type: '',
    location: '',
    industry: '',
  });

  const { jobs, loading, error } = usePublicJobs(filters);

  if (!isSupabaseConfigured) {
    return (
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Find Your Next Opportunity</h1>
          <p className={styles.heroSubtitle}>Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Find Your Next Opportunity</h1>
        <p className={styles.heroSubtitle}>Browse jobs from local businesses in your area</p>
      </div>

      <div className={styles.filters}>
        <Input
          label="Search"
          placeholder="Job title or keyword..."
          value={filters.search || ''}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <Input
          label="Location"
          placeholder="City, state..."
          value={filters.location || ''}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />
        <Select
          label="Employment Type"
          value={filters.employment_type || ''}
          onChange={(e) => setFilters({ ...filters, employment_type: e.target.value })}
          options={EMPLOYMENT_TYPES}
        />
        <Select
          label="Industry"
          value={filters.industry || ''}
          onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
          options={INDUSTRIES}
        />
      </div>

      {loading && (
        <div className={styles.centered}>
          <Spinner />
        </div>
      )}

      {error && (
        <div className={styles.error}>{error}</div>
      )}

      {!loading && !error && jobs.length === 0 && (
        <EmptyState
          icon={<Briefcase size={48} />}
          title="No jobs found"
          description="Try adjusting your search filters or check back later."
        />
      )}

      {!loading && jobs.length > 0 && (
        <div className={styles.grid}>
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
