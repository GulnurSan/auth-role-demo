export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Şifre opsiyonel olabilir veya test amaçlı string tutulabilir.
  role: UserRole;
  is2FAEnabled?: boolean;
}
