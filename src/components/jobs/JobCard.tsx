import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Building2, ArrowRight } from 'lucide-react';
import { Job } from '@/types';
import Badge from '@/components/ui/Badge';
import styles from './JobCard.module.css';

type JobCardProps = {
  job: Job;
};

function formatSalary(min: number | null, max: number | null): string {
  if (!min && !max) return 'Salary not specified';
  if (min && max) return `$${min.toLocaleString()} – $${max.toLocaleString()}`;
  if (min) return `From $${min.toLocaleString()}`;
  return `Up to $${max?.toLocaleString()}`;
}

const employmentTypeColors: Record<string, 'primary' | 'success' | 'warning' | 'info' | 'neutral'> = {
  'full-time': 'success',
  'part-time': 'info',
  'contract': 'warning',
  'internship': 'primary',
  'temporary': 'neutral',
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.jobInfo}>
          <h3 className={styles.title}>
            <Link to={`/jobs/${job.id}`} className={styles.titleLink}>
              {job.title}
            </Link>
          </h3>
          {job.profiles && (
            <div className={styles.company}>
              <Building2 size={14} />
              <span>{job.profiles.business_name}</span>
            </div>
          )}
        </div>
        <Badge variant={employmentTypeColors[job.employment_type] ?? 'neutral'}>
          {job.employment_type.replace('-', ' ')}
        </Badge>
      </div>

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <MapPin size={14} />
          {job.location}
        </span>
        <span className={styles.metaItem}>
          <DollarSign size={14} />
          {formatSalary(job.salary_min, job.salary_max)}
        </span>
        <span className={styles.metaItem}>
          <Clock size={14} />
          {new Date(job.created_at).toLocaleDateString()}
        </span>
      </div>

      {job.industry && (
        <div className={styles.industry}>
          <Badge variant="neutral">{job.industry}</Badge>
        </div>
      )}

      <div className={styles.description}>
        {job.description.slice(0, 180)}{job.description.length > 180 ? '...' : ''}
      </div>

      <Link to={`/jobs/${job.id}`} className={styles.viewLink}>
        View Details <ArrowRight size={14} />
      </Link>
    </div>
  );
}
