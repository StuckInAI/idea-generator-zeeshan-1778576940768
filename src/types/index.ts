export type ApplicationStatus = 'new' | 'reviewed' | 'interview' | 'hired' | 'rejected';

export type UserRole = 'admin' | 'recruiter';

export type Profile = {
  id: string;
  user_id: string;
  business_name: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export type Job = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  location: string;
  employment_type: string;
  salary_min: number | null;
  salary_max: number | null;
  industry: string | null;
  status: 'active' | 'inactive' | 'draft';
  created_at: string;
  updated_at: string;
  profiles?: {
    business_name: string;
  };
};

export type Application = {
  id: string;
  job_id: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone?: string | null;
  cover_letter: string | null;
  resume_url: string | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
};

export type ApplicationWithJob = Application & {
  jobs?: {
    id: string;
    title: string;
    location: string;
    employment_type: string;
  };
};
