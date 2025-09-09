import { User } from '@/interfaces/interface';
import { UserRole } from '@/interfaces/enum';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@tredora.io',
    password: 'password123',
    role: UserRole.ADMIN,
    accessToken: 'token123',
    refreshToken: 'refresh123'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    accessToken: 'token456',
    refreshToken: 'refresh456'
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    accessToken: 'token789',
    refreshToken: 'refresh789'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@tredora.io',
    password: 'password123',
    role: UserRole.ADMIN,
    accessToken: 'token101',
    refreshToken: 'refresh101'
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'david.wilson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    accessToken: 'token202',
    refreshToken: 'refresh202'
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    accessToken: 'token303',
    refreshToken: 'refresh303'
  }
];
