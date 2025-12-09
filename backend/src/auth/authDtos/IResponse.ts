export interface AuthResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password?: string;
  //role: 'student' | 'admin';
  //walletBalance: number;
  //subscriptionStatus: 'active' | 'inactive' | 'expired';
  //subscriptionType?: 'monthly' | 'yearly';
  //subscriptionEndDate?: string;
}
