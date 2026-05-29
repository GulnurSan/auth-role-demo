import { User, UserRole } from '../types';

export const users: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: UserRole.ADMIN,
  },
  {
    id: '2',
    name: 'Standard User',
    email: 'user@example.com',
    password: 'password123',
    role: UserRole.USER,
  },
];
