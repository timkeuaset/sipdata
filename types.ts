
export interface School {
  id: string;
  npsn: string;
  name: string;
  type: 'SDN' | 'SMPN';
  district: string;
  status: 'sent' | 'pending';
  dateSubmitted: string | null;
}

export type Page = 'upload' | 'dashboard' | 'schools';

export interface SchoolStats {
  sentCount: number;
  pendingCount: number;
  totalSchools: number;
  totalDistricts: number;
  sdnSent: number;
  smpnSent: number;
  totalSdn: number;
  totalSmpn: number;
  sdnProgress: number;
  smpnProgress: number;
  totalProgress: number;
}

export interface DistrictProgress {
  district: string;
  sent: number;
  total: number;
  progress: number;
}
