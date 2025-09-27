export interface Profile {
  id: string;
  avatar: {
    id: number;
    image_high_url: string;
    image_medium_url: string;
    image_low_url: string;
  } | null;
  name: string;
  last_name: string;
  email: string;
  role: {
    value: number;
    label: string;
  };
  last_login: string;
  staff_role: {
    value: number;
    label: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  is_active: boolean;
  avatar: {
    id: number;
    image_high_url: string;
    image_medium_url: string;
    image_low_url: string;
  } | null;
  type: string;
  created: string;
  modified: string;
  role: string;
}

export interface LoginResponse {
  user: User;
  tokens: {
    refresh: string;
    access: string;
  };
}
