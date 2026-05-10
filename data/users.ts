import { User, UserRole } from '../types';

export const users: User[] = [
  {
    id: '1',
    name: 'Admin Kullanıcısı',
    email: 'admin@example.com',
    password: 'password123',
    role: UserRole.ADMIN,
  },
  {
    id: '2',
    name: 'Standart Kullanıcı',
    email: 'user@example.com',
    password: 'password123',
    role: UserRole.USER,
  },
];
