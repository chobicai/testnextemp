
export interface Workflow {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  file_url?: string;
  documentation?: string;
  tutorial_url?: string;
  is_free: boolean;
  whop_checkout_url?: string;
  created_at?: string;
  category?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  is_pro: boolean; // Derived from subscription status
  subscription_end_date?: string;
}

export interface AuthState {
  user: any | null; // Supabase user object
  profile: UserProfile | null;
  loading: boolean;
}
