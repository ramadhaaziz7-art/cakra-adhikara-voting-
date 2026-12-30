export type Role = 'member' | 'admin';

export interface Member {
  id: string;
  full_name: string;
  email: string;
  member_number: string | null;
  phone: string | null;
  role: Role;
  created_at: string;
}

export type CandidateCategory = 'putra' | 'putri';

export interface Candidate {
  id: string;
  category: CandidateCategory;
  name: string;
  member_names: string;
  photo_url: string | null;
  vision: string | null;
  mission: string | null;
}

export interface VoteTallyRow extends Candidate {
  vote_count: number;
}

export type AttendanceStatus = 'hadir' | 'izin' | 'sakit' | 'alpa';

export interface AttendanceRecord {
  id: string;
  member_id: string;
  date: string;
  status: AttendanceStatus;
  note: string | null;
  created_at: string;
  member?: Member;
}
