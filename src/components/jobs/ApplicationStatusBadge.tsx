import Badge from '@/components/ui/Badge';
import { ApplicationStatus } from '@/types';

type ApplicationStatusBadgeProps = {
  status: ApplicationStatus;
};

const statusConfig: Record<ApplicationStatus, { variant: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'; label: string }> = {
  new: { variant: 'primary', label: 'New' },
  reviewed: { variant: 'info', label: 'Reviewed' },
  interview: { variant: 'warning', label: 'Interview' },
  hired: { variant: 'success', label: 'Hired' },
  rejected: { variant: 'danger', label: 'Rejected' },
};

export default function ApplicationStatusBadge({ status }: ApplicationStatusBadgeProps) {
  const config = statusConfig[status] ?? statusConfig.new;
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
